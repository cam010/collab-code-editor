'use client';

interface fileContextMenuProps {
    fileId: string,
    x: number,
    y: number
    openFile: (fileId: string) => void
    renameFile: (fileId: string) => void
}


export default function fileContextMenuComponent({ fileId, x, y, openFile, renameFile }: fileContextMenuProps) {
    return (
        <>
            <style>{`
        .cm-menu {
          position: fixed;
          min-width: 160px;
          margin: 0;
          padding: 4px;
          list-style: none;
          background: #fff;
          border: 1px solid #ddd;
          border-radius: 6px;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
          font-family: system-ui, sans-serif;
          z-index: 1000;
        }
        .cm-item {
          padding: 8px 12px;
          border-radius: 4px;
          font-size: 14px;
          color: #222;
          cursor: pointer;
        }
        .cm-item:hover { background: #eef2ff; }
        .cm-item.danger { color: #c62828; }
        .cm-item.danger:hover { background: #fdecea; }
        .cm-sep { height: 1px; margin: 4px 0; background: #eee; }
      `}</style>

            <ul className="cm-menu" style={{ top: y, left: x }} role="menu">
                <button className="cm-item" role="menuitem" style={{ "width": "100%", "textAlign": "left" }} onClick={() => openFile(fileId)} >Open</button>
                <li></li>
                <button className="cm-item" role="menuitem" style={{ "width": "100%", "textAlign": "left" }} onClick={() => renameFile(fileId)}>Rename</button>
                <li></li>
                <button className="cm-item" role="menuitem" style={{ "width": "100%", "textAlign": "left" }}>Duplicate</button>
                <li className="cm-sep" role="separator" />
                <button className="cm-item danger" role="menuitem" style={{ "width": "100%", "textAlign": "left" }}>Delete</button>
            </ul>
        </>
    );
}