//const Note = require('../models/Note')
const Music = require('../models/Music')
const User = require('../models/User')
const asyncHandler = require('express-async-handler')

// @desc Get all notes 
// @route GET /notes
// @access Private
const getAllMusic = asyncHandler(async (req, res) => {
    const music = await Music.find().lean()

    if (!music?.length) {
        return res.status(400).json({ message: 'No music found' })
    }

    // const notesWithUser = await Promise.all(notes.map(async (note) => {
    //     const user = await User.findById(note.user).lean().exec()
    //     return { ...note, username: user.username }
    // }))
    //res.json(notesWithUser)
    
    res.json(music)
})

// @desc Create new note
// @route POST /notes
// @access Private
const createNewMusic = asyncHandler(async (req, res) => {
//    const { user, title, text } = req.body
    const {userid,song,songimg,singer,title,desc} = req.body
    // Confirm data
    if ( !userid || !singer || !title || !song) {
        return res.status(400).json({ message: 'All fields are required' })
    }


    // Create and store the new user 
    const music = await Music.create({song,songimg,singer,title,desc,})

    const uid = await User.findById(userid).exec();
   
    User.updateOne(
        { _id: uid },
        { $push: { musiclist: music } }
      ).then(() => {console.log('String pushed successfully');
        }).catch((error) => {console.error('Error pushing string:', error);});

    if (music) { // Created 
        return res.status(201).json({ message: 'New music created' })
    } else {
        return res.status(400).json({ message: 'Invalid music data received' })
    }

})

// @desc Update a note
// @route PATCH /notes
// @access Private
// const updateNote = asyncHandler(async (req, res) => {
//     const { id, user, title, text, completed } = req.body

//     // Confirm data
//     if (!id || !user || !title || !text || typeof completed !== 'boolean') {
//         return res.status(400).json({ message: 'All fields are required' })
//     }

//     // Confirm note exists to update
//     const note = await Note.findById(id).exec()

//     if (!note) {
//         return res.status(400).json({ message: 'Note not found' })
//     }

//     // Check for duplicate title
//     const duplicate = await Note.findOne({ title }).lean().exec()

//     // Allow renaming of the original note 
//     if (duplicate && duplicate?._id.toString() !== id) {
//         return res.status(409).json({ message: 'Duplicate note title' })
//     }

//     note.user = user
//     note.title = title
//     note.text = text
//     note.completed = completed

//     const updatedNote = await note.save()

//     res.json(`'${updatedNote.title}' updated`)
// })

// @desc Delete a note
// @route DELETE /notes
// @access Private
const deleteMusic = asyncHandler(async (req, res) => {
    const { id,userid } = req.body

    // Confirm data
    if (!id) {
        return res.status(400).json({ message: 'Music ID required' })
    }

    // Confirm note exists to delete 
    const music = await Music.findById(id).exec()

    if (!music) {
        return res.status(400).json({ message: 'music not found' })
    }

    const uid = await User.findById(userid).exec();

    User.updateOne(
        { _id: uid },
        { $pull: { musiclist: { $in: [music] } } }
      ).then(() => {console.log('String deleted successfully');
        }).catch((error) => {console.error('Error deleting string:', error);});

    const result = await music.deleteOne()

    const reply = `music '${result.title}' with ID ${result._id} deleted`

    res.json(reply)
})

module.exports = {
    getAllMusic,
    createNewMusic,
//    updateNote,
    deleteMusic
}