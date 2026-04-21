const asciiFiles = [
    'aphextwin.txt',
    //'bull.txt',
    'akira.txt',
    'velociraptor.txt',
];

const el = document.getElementById('ascii-art');
const wrapper = document.getElementById('ascii-wrapper');
const BASE = window.location.pathname.includes('/portfolio/')
    ? '/portfolio/'
    : '/';

let isAnimating = false;
let currentSection = 'home';
let currentFileName = null;

const asciiLinks = {
    //ASCII Art Links
    'aphextwin.txt': [
        { x: 0, y: 1, width: 64, height: 49, url: "https://youtu.be/lyXgX7OmCuA?si=5BJu-p7ChpjcY_GT" }
    ],
    'akira.txt': [
        { x: 0, y: 1, width: 64, height: 49, url: "https://youtu.be/Fnt9CfhoGYQ?si=H5h-o2ckM_2RvYll" }
    ],
    'velociraptor.txt': [
        { x: 7, y: 2, width: 49, height: 48, url: "https://youtu.be/Ln04wQkEXM4?si=73LNPSd5lIHOhGtq" }
    ],

    //Section Links
    'contact.txt': [
        { x: 9, y: 27, width: 10, height: 10, url: "https://github.com/ErickRdrgz" },
        { x: 27, y: 27, width: 10, height: 10, url: "https://www.linkedin.com/in/erick-rodriguez-se/" },
        { x: 45, y: 27, width: 10, height: 10, url: "mailto:erickrodriguez.work@gmail.com" }
    ],
    'projects.txt': [
    { x: 25, y: 26, width: 15, height: 10, url: "https://www.linkedin.com/in/erick-rodriguez-se/" },
    ],
};

function typeWriter(element, text, speed) {
    const lines = text.split('\n');
    let i = 0;
    element.textContent = '';

    function typing() {
        if (i < lines.length) {
            element.textContent += lines[i] + '\n';
            i++;
            setTimeout(typing, speed);
        } else {
            isAnimating = false;

            if (currentFileName) {
                renderLinks(currentFileName);
            }
        }
    }

    typing();
}

function untypeWriter(element, speed, callback) {
    const lines = element.textContent.split('\n');
    let i = lines.length;

    function untyping() {
        if (i > 0) {
            i--;
            element.textContent = lines.slice(0, i).join('\n');
            setTimeout(untyping, speed);
        } else if (callback) {
            callback();
        }
    }

    untyping();
}

function loadAndType(file) {
    fetch(`${BASE}${file}`)
        .then(res => res.text())
        .then(data => {
            currentFileName = file.split('/').pop();

            el.textContent = data;
            el.style.visibility = 'hidden';

            const rect = el.getBoundingClientRect();
            el.style.minWidth = rect.width + 'px';
            el.style.height = rect.height + 'px';

            el.textContent = '';
            el.style.visibility = 'visible';

            clearLinks();

            typeWriter(el, data, 30);
        })
        .catch(err => console.error('Failed to load file:', err));
}

function renderLinks(fileName) {
    const links = asciiLinks[fileName];
    if (!links) return;

    const charWidth = getCharWidth();
    const lineHeight = getLineHeight();

    links.forEach(link => {
        const a = document.createElement('a');
        a.href = link.url;
        a.target = '_blank';
        a.className = 'ascii-link';

        a.style.position = 'absolute';
        a.style.left = `${link.x * charWidth}px`;
        a.style.top = `${link.y * lineHeight}px`;
        a.style.width = `${link.width * charWidth}px`;
        a.style.height = `${link.height * lineHeight}px`;

        //a.style.background = 'rgba(255,0,0,0.2)';

        wrapper.appendChild(a);
    });
}

function clearLinks() {
    wrapper.querySelectorAll('.ascii-link').forEach(el => el.remove());
}

function getCharWidth() {
    const span = document.createElement('span');
    span.textContent = 'A';
    span.style.visibility = 'hidden';
    span.style.fontFamily = 'CourierPrime';
    document.body.appendChild(span);

    const width = span.getBoundingClientRect().width;
    span.remove();
    return width;
}

function getLineHeight() {
    return parseFloat(getComputedStyle(el).lineHeight);
}

const randomFile = asciiFiles[Math.floor(Math.random() * asciiFiles.length)];
loadAndType(`ascii/${randomFile}`);

document.querySelectorAll('.navbar button').forEach(button => {
    button.addEventListener('click', () => {
        if (isAnimating) return;

        let target;

        if (button.dataset.action === 'home') {
            target = 'home';
        } else {
            target = button.dataset.target;
        }

        if (target === currentSection && target !== 'home') return;

        isAnimating = true;
        currentSection = target;

        let file;

        if (target === 'home') {
            file = `ascii/${asciiFiles[Math.floor(Math.random() * asciiFiles.length)]}`;
        } else {
            file = `sections/${target}.txt`;
        }

        untypeWriter(el, 10, () => {
            loadAndType(file);
        });
    });
});

document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});