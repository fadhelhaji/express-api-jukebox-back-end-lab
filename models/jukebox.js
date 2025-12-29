const mongoose = require('mongoose')
const {Schema, model} = mongoose

const JukeboxSchema = ({
    title: {
        type: String,
        required: true,
    },
    artist: {
        type: String,
        required: true,
    },
})

const Jukebox = model('Jukebox', JukeboxSchema)

module.exports = Jukebox