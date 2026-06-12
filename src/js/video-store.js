// Armazena blobs de vídeo no IndexedDB para persistir entre páginas.
const VideoDB = {
    _db: null,

    open() {
        if (this._db) return Promise.resolve(this._db);
        return new Promise((resolve, reject) => {
            const req = indexedDB.open('pascal_videos', 1);
            req.onupgradeneeded = e => e.target.result.createObjectStore('videos');
            req.onsuccess = e => { this._db = e.target.result; resolve(this._db); };
            req.onerror   = () => reject(req.error);
        });
    },

    async save(key, blob) {
        const db = await this.open();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('videos', 'readwrite');
            tx.objectStore('videos').put(blob, key);
            tx.oncomplete = resolve;
            tx.onerror    = () => reject(tx.error);
        });
    },

    async get(key) {
        const db = await this.open();
        return new Promise((resolve, reject) => {
            const tx  = db.transaction('videos', 'readonly');
            const req = tx.objectStore('videos').get(key);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror   = () => reject(req.error);
        });
    },

    async remove(key) {
        const db = await this.open();
        return new Promise((resolve, reject) => {
            const tx = db.transaction('videos', 'readwrite');
            tx.objectStore('videos').delete(key);
            tx.oncomplete = resolve;
            tx.onerror    = () => reject(tx.error);
        });
    },
};
