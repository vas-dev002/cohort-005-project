# Comments reach the browser already rendered to HTML

A comment's body is untrusted markdown written by a Student, so it is rendered to HTML on the server by `renderComment` (`app/lib/comment-markdown.server.ts`) before it leaves the loader. The browser receives `RenderedComment`, which carries both the sanitised `bodyHtml` to show and the raw `body`, kept only to fill the edit box. The sanitising renderer and its syntax highlighter are server-only, so the browser never parses a comment's markdown itself.

## Considered Options

- **Send the raw markdown and render it in the browser**: rejected, because it would ship the renderer and highlighter to every reader and put the one piece of code that stands between a Student's text and stored XSS where anyone can change what runs.
- **Store the rendered HTML in the database**: rejected, because a fix to the renderer would then leave every existing comment rendered the old way.
