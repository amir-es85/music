async function getLyrics() {
    const artist = document.querySelector('#artist').value.trim();
    const title = document.querySelector('#title').value.trim();
    const lyricsv = document.querySelector('#lyrics');

    if (!artist || !title) {
        lyricsv.textContent = "Please enter artist and title.";
        return;
    }

    try {
        const res = await fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`);
        const data = await res.json();

        if (data.lyrics) {
            const lines = data.lyrics.split('\n');
            const part = lines.slice(0, 10).join('\n');
            lyricsv.textContent = part + "\n\n... (truncated)";
        } else {
            lyricsv.textContent = "Lyrics not found.";
        }
    } catch (err) {
        lyricsv.textContent = "Error fetching lyrics.";
    }
}

