'use client';

import FileItemComponent from "./fileItem";
import type { FileItem, Language } from "@/app/types/codeEditor";

import { AskFilenamePopup } from "./askFilenamePopup";
import { useState, useEffect } from "react";
import FileContextMenu from "./fileContextMenu";


interface FileExplorerProps {
    fileList: FileItem[]
    setSelectedFileId: (id: string) => void
    selectedFileId: string | null
    addFile: (name: string) => Promise<void>
    renameFile: (fileId: string, newName: string) => Promise<void>
}


type ContextMenuState = {
    fileId: string;
    x: number;
    y: number;
} | null;

export default function FileExplorer({ fileList, setSelectedFileId, selectedFileId, addFile, renameFile }: FileExplorerProps) {

    const [isFilenamePopupOpen, setIsFilenamePopupOpen] = useState(false);
    const [renamingFileId, setRenamingFileId] = useState<string | null>(null);

    // Add File functionality

    const handleAddFileConfirm = (fileName: string) => {
        addFile(fileName);
        setIsFilenamePopupOpen(false);
    };

    // Right Click Context menu functionality

    const [contextMenu, setContextMenu] =
        useState<ContextMenuState>(null);

    function openContextMenu(fileId: string, clientX: number, clientY: number) {
        setContextMenu({
            fileId,
            x: clientX,
            y: clientY,
        });
    }

    useEffect(() => {
        function handleClick() {
            setContextMenu(null);
        }

        document.addEventListener("click", handleClick);

        return () => {
            document.removeEventListener("click", handleClick);
        };
    }, []);

    // Rename File functionality

    const handleRenameFileConfirm = async (fileId: string, fileName: string) => {
        await renameFile(fileId, fileName);
        setIsFilenamePopupOpen(false);
        setRenamingFileId(null);
    }
    const handleRenameRequest = (fileId: string) => {
        setRenamingFileId(fileId);
        setIsFilenamePopupOpen(true);
    };

    return <div style={{ width: '15vw', height: '90vh' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '3% 0 5% 0' }}>
            <h2 style={{ margin: '0 0 0 5%', fontSize: '16px', fontWeight: 600 }}>Files</h2>
            <button onClick={() => setIsFilenamePopupOpen(true)} style={{
                width: '28px',
                height: '28px',
                borderRadius: '50%',
                border: 'none',
                backgroundColor: '#e5e7eb',
                color: '#374151',
                fontSize: '16px',
                fontWeight: 600,
                lineHeight: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'background-color 0.15s ease, transform 0.1s ease',
                margin: '0 5% 0 0'
            }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#d1d5db')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#e5e7eb')}
                onMouseDown={(e) => (e.currentTarget.style.transform = 'scale(0.92)')}
                onMouseUp={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                title="Add File"
            >
                +
            </button>
        </div>
        {fileList.map((file) => (<FileItemComponent key={file.id} file={file} setSelectedFileId={setSelectedFileId} isSelected={file.id === selectedFileId} openContextMenu={(fileId, x, y) => setContextMenu({ fileId, x, y })} />))}
        <AskFilenamePopup
            isOpen={isFilenamePopupOpen}
            onConfirm={async (fileName) => {
                if (renamingFileId) {
                    await handleRenameFileConfirm(
                        renamingFileId,
                        fileName
                    );
                } else {
                    await handleAddFileConfirm(fileName);
                }
            }}
            onCancel={() => {
                setIsFilenamePopupOpen(false);
                setRenamingFileId(null);
            }}
            title={renamingFileId ? "Rename File" : "New File"}
            actionLabel={renamingFileId ? "Rename" : "Add"}
        />
        {contextMenu && (
            <FileContextMenu
                fileId={contextMenu.fileId}
                x={contextMenu.x}
                y={contextMenu.y}
                openFile={setSelectedFileId}
                renameFile={handleRenameRequest}
            />
        )}
    </div>
}


