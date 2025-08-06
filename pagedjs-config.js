class MyHandler extends Paged.Handler {
    constructor(chunker, polisher, caller) {
        super(chunker, polisher, caller);
    }

    beforeParsed(content) {
        // Force content into 2 pages
        const style = document.createElement('style');
        style.innerHTML = `
            @page {
                size: A4;
                margin: 12mm;
            }
            
            .worksheet {
                page-break-after: always;
                height: calc(297mm - 24mm);
            }
            
            .page-2 {
                page-break-before: always;
            }
        `;
        document.head.appendChild(style);
    }
}

Paged.registerHandlers(MyHandler);