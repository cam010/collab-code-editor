'use client';

import Editor from './Components/CodeEditor/codeEditor';
import Navbar from './Components/Navbar/navbar';
import Menubar from './Components/Menubar/menubar';
import { useEffect, useState } from 'react';
import type { FileItem, Language } from '../types/codeEditor';
import FileExplorer from './Components/FileExplorer/fileExplorer';
import { getWorkspaceFiles, createFile, updateFile as updateFileApi } from '../lib/fileApi';

// DEV TESTING ONLY
const workspaceId = process.env.NEXT_PUBLIC_DEV_WORKSPACE_ID


export default function Page() {

  const [files, setFiles] = useState<FileItem[]>([])
  const [selectedFileId, setSelectedFileId] = useState<string | null>(null);

  const selectedFile = files.find(
    (file) => file.id === selectedFileId
  )

  // Load workspace files from server on refresh
  useEffect(() => {
    const loadFiles = async () => {
      if (!workspaceId) {
        console.error('Missing workspace ID');
        return;
      }
      try {
        const persistedFiles = await getWorkspaceFiles(workspaceId);

        setFiles(persistedFiles);

        if (persistedFiles.length > 0) {
          setSelectedFileId(persistedFiles[0].id);
        }
      } catch (error) {
        console.error('Failed to load files:', error);
      }
    };

    loadFiles();

  }, [])


  // Send content update to server 750ms after selected file change / file content change
  useEffect(() => {
    if (!workspaceId || !selectedFileId || !selectedFile) {
      return;
    }

    const timeoutId = setTimeout(async () => {
      try {
        await updateFile(
          workspaceId,
          selectedFileId,
          undefined,
          selectedFile.content
        );
      } catch (error) {
        console.error('Failed to save file content:', error);
      }
    }, 750);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [selectedFile?.content, selectedFileId]);

  const updateFileContent = (content: string) => {
    setFiles((currentFiles) =>
      currentFiles.map((file) =>
        file.id === selectedFileId
          ? { ...file, content }
          : file
      )
    );
  };

  const addFile = async (name: string) => {
    if (!workspaceId) {
      console.error('Missing workspace ID');
      return;
    }
    try {
      const newFile = await createFile(workspaceId, name);

      setFiles((prevFiles) => [...prevFiles, newFile]);
      setSelectedFileId(newFile.id);
    } catch (error) {
      console.error('Failed to create file:', error);
    }
  };

  const setLanguage = async (language: Language) => {

    if (!workspaceId) {
      console.error('Missing workspace ID');
      return;
    }
    if (!selectedFileId) {
      console.error('Missing file ID');
      return;
    }

    try {
      await updateFile(workspaceId, selectedFileId, language = language)

      setFiles((currentFiles) =>
        currentFiles.map((file) =>
          file.id === selectedFileId
            ? { ...file, language }
            : file
        )
      );
    } catch {
      console.error("Failed to update file language");
    }

  }

  const renameFile = async (fileId: string, newName: string) => {
    if (!workspaceId) {
      console.error('Missing workspace ID');
      return;
    }
    if (!fileId) {
      console.error('Missing file ID');
      return;
    }
    try {
      await updateFile(workspaceId, fileId, undefined, undefined, newName)

      setFiles((currentFiles) =>
        currentFiles.map((file) =>
          file.id === fileId
            ? { ...file, name: newName }
            : file
        )
      )

    } catch {
      console.error("Failed to rename file")
    }
  }

  const updateFile = async (workspaceId: string, fileId: string, language?: Language, content?: string, newFileName?: string) => {
    try {
      await updateFileApi(workspaceId, fileId, language, content, newFileName)
    } catch (error) {
      console.error("Error updating file")
      throw error;
    }
  }


  return (
    <>
      <Menubar />

      {selectedFile && (
        <Navbar
          language={selectedFile.language}
          setLanguage={setLanguage}
        />
      )}

      <div style={{ display: 'flex' }}>
        <FileExplorer
          fileList={files}
          setSelectedFileId={setSelectedFileId}
          selectedFileId={selectedFileId}
          addFile={addFile}
          renameFile={renameFile}
        />

        {selectedFile && (
          <Editor
            file={selectedFile}
            onCodeChange={updateFileContent}
          />
        )}
      </div>
    </>
  );
}