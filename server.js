    const express = require('express')
    const cors = require ('cors')
    const fs = require ('fs')
    const multer = require('multer')

    const app = express()
    app.use(cors())
    app.use(express.json())

    if (!fs.existsSync('uploads')){
        fs.mkdirSync('uploads')
    }

    const storage = multer.diskStorage({
        destination: 'uploads/',
        filename: (req, file, cb) =>{
            cb(null, Date.now() + '-' + file.originalname);
        }
    });

    const fileFilter = (req, file, cb) => {
        const allowedMimes = ['image/jpeg', 'image/png', 'image/gif', 'application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if( allowedMimes.includes(file.mimetype)){
            cb(null, true);
        } else {
            cb(new Error('Nem támogatott fájl típus!'));
        }
    };

    const upload = multer ({
        storage: storage,
        fileFilter: fileFilter,
        limits: {
            fileSize: 10 * 1024 * 1024
        }
    });


    app.post('/upload', upload.single('file'), (req, res) => {
        res.json({
            message: 'Fájl sikeresen feltöltve!',
            file: req.file
        });
    });
    

    app.listen(3000, () =>{
        console.log('server runs on port 3000')
    });