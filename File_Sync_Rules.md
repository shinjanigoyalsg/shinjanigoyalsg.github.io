# Sync and Backup Rules — SG_resume_website

Apply these exclusions when selecting files and folders for sync or backup. Items that match a rule below are unsupported and must be excluded.

## General exclusions

- macOS aliases; Windows or macOS mounted drives; Windows shortcuts; and Windows symbolic links.
- Hidden files and folders.
- On Windows, files or folders with the `OFFLINE`, `REPARSE_POINT`, `SYSTEM`, or `TEMPORARY` attribute.
- Files whose type/extension is `tmp`, `temp`, `swp`, or `lnk`.
- Any file or folder whose name starts with `~`.
- Any file or folder whose name is or contains one of these names:
  - `@eadir`
  - `.SynologyWorkingDirectory`
  - `#recycle`
  - `desktop.ini`
  - `.DS_STORE`
  - `Icon` followed by a carriage return (`\r`)
  - `thumbs.db`
  - `$Recycle.Bin`
  - `@sharebin`
  - `System Volume Information`
  - `Program Files`
  - `Program Files (x86)`
  - `ProgramData`
  - `#snapshot`
- For **Backup Tasks only**, also exclude names containing `@tmp`, `tmp`, or `temp`.

## Windows-specific exclusions

- Paths containing any of these characters: `* : ? \ / " < > |`.
- Any file or folder whose name or path is longer than 247 characters.
- Shortcuts and symbolic links.
- Files or folders with the `OFFLINE`, `REPARSE_POINT`, `SYSTEM`, or `TEMPORARY` attribute.

## macOS-specific exclusions

- Paths containing `\` or `/`.
- Any file or folder whose path is longer than 768 characters.
- File names longer than 255 characters.
- Files of type `Icon`, socket, device node, or FIFO.
