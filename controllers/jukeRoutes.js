const { log } = require("node:console")
const Jukebox = require("../models/jukebox")
const express = require('express')
const router = express.Router()


router.post('/', async (req, res)=>{
    try {
        const newRecord = Jukebox.create(req.body)
        res.status(201).json({message: "Track added succesfully", track: newRecord})
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Could not add track:("})
    }
})

router.get('/', async (req, res)=>{
    try {
        const foundRecords = await Jukebox.find()
        res.status(200).json({message: "Tracks found!", records: foundRecords})
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Tracks could not be found:("})
    }
})

router.get('/:id', async (req, res)=>{
    try {
        const recordInfo = await Jukebox.findById(req.params.id)
        res.status(200).json({message: "Record found!", Details: recordInfo})
    } catch (error) {
        console.log(error);
        res.status(404).json({error: "Could not find record:("})
    }
})

router.delete('/:id', async (req, res)=>{
    try {
        const deleteRecord = await Jukebox.findByIdAndDelete(req.params.id)
        if(deleteRecord) {
            res.status(200).json({message: "Record Deleted"})
        } else {
            res.status(500).json({error: "Could not delete record:("})
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Could not delete record:("})
    }
})

router.put('/:id', async (req, res)=>{
    try {
        const updatedRecord = await Jukebox.findByIdAndUpdate(req.params.id, req.body, {new: true})
        if(!updatedRecord){
            res.status(404).json({error: "Could not find record:("})
        } else {
            res.status(200).json({message: "Record updated succesfully", Details: updatedRecord})
        }
    } catch (error) {
        console.log(error);
        res.status(500).json({error: "Error occured"})
    }
})

module.exports = router

