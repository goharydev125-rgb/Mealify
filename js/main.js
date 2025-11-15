(function () {
    document.addEventListener('contextmenu', e => e.preventDefault());
    document.addEventListener('keydown', function (e) {
        if (e.key === 'F12' || e.keyCode === 123) {
            e.preventDefault();
            return false;
        }
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && ['I', 'J', 'C'].includes(e.key.toUpperCase())) {
            e.preventDefault();
            return false;
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === 'U') {
            e.preventDefault();
            return false;
        }
        if ((e.ctrlKey || e.metaKey) && e.key.toUpperCase() === 'S') { e.preventDefault(); return false; }
    });

    document.addEventListener('selectstart', function (e) {
    });

    let devtoolsOpen = false;
    const threshold = 160;

    function showBlocker() {
        if (document.getElementById('__devtools_blocker')) return;
        const b = document.createElement('div');
        b.id = '__devtools_blocker';
        Object.assign(b.style, {
            position: 'fixed',
            inset: '0',
            background: 'rgba(255,255,255,0.98)',
            color: '#222',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 2147483647,
            fontSize: '18px',
            textAlign: 'center',
            padding: '20px'
        });
        b.innerText = 'Developer tools detected. Close them to continue.';
        document.body.appendChild(b);
    }

    function hideBlocker() {
        const ex = document.getElementById('__devtools_blocker');
        if (ex) ex.remove();
    }

    function consoleCheck() {
        const start = Date.now();
        const obj = {};
        Object.defineProperty(obj, 'toString', {
            get: function () {
                devtoolsOpen = true;
                return () => 'devtools';
            }
        });

        console.log('%c', obj);
        return Date.now() - start;
    }

    function detectDevTools() {
        const widthDiff = window.outerWidth - window.innerWidth;
        const heightDiff = window.outerHeight - window.innerHeight;
        const dimOpen = (widthDiff > threshold) || (heightDiff > threshold);

        let consoleLatency = 0;
        try { consoleLatency = consoleCheck(); } catch (e) { /* ignore */ }

        const open = dimOpen || devtoolsOpen || consoleLatency > 100;

        if (open && !devtoolsOpen) {
            devtoolsOpen = true;
            showBlocker();
        } else if (!open && devtoolsOpen) {
            devtoolsOpen = false;
            hideBlocker();
        }
    }


    setInterval(detectDevTools, 1000);


    document.addEventListener('keyup', function (e) {
        if ((e.shiftKey && e.key === 'F10') || (e.key === 'ContextMenu')) {
            e.preventDefault();
            return false;
        }
    });



})();