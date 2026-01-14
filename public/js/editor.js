// Initialize CodeMirror Editors
const htmlEditor = CodeMirror.fromTextArea(document.getElementById('htmlEditor'), {
    mode: 'xml',
    theme: 'dracula',
    lineNumbers: true,
    autoCloseTags: true
});

const cssEditor = CodeMirror.fromTextArea(document.getElementById('cssEditor'), {
    mode: 'css',
    theme: 'dracula',
    lineNumbers: true,
    autoCloseBrackets: true
});

// Update Preview Function
function updatePreview() {
    const html = htmlEditor.getValue();
    const css = cssEditor.getValue();
    const previewFrame = document.getElementById('preview');
    const previewDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;

    previewDoc.open();
    previewDoc.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
            <style>
                body { 
                    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                    padding: 20px; 
                    margin: 0;
                    color: #1e293b;
                    line-height: 1.5;
                }
                ${css}
            </style>
        </head>
        <body>
            ${html}
        </body>
        </html>
    `);
    previewDoc.close();
}

// Event Listeners for Live Update
htmlEditor.on('change', updatePreview);
cssEditor.on('change', updatePreview);

// Run Button (Manual trigger)
document.getElementById('runBtn').addEventListener('click', updatePreview);

// Lesson Navigation Logic
document.querySelectorAll('.lesson-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Update Title and Content
        const target = e.currentTarget;
        const title = target.innerText;
        const content = target.getAttribute('data-content'); 
        const starterHtml = target.getAttribute('data-html');
        const starterCss = target.getAttribute('data-css');

        document.getElementById('lessonTitle').innerText = title;
        document.getElementById('lessonContent').innerHTML = content;

        // Set Editor Values
        htmlEditor.setValue(starterHtml || '<!-- Write your HTML here -->');
        cssEditor.setValue(starterCss || '/* Write your CSS here */');
        
        // Run update
        updatePreview();
    });
});
