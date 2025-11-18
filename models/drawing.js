const mongoose = require('mongoose');
const Schema = mongoose.Schema;

/** @typedef {mongoose.Document & { title: string; rpm: string; body: string; ratio: string; torque: string; axis: string; imageUrl: string; user:mongoose.Schema.Types.ObjectId  }} DrawingDocument */
/** @typedef {mongoose.Model<DrawingDocument> } DrawingModel */

// what about the footprint of the user who creates a drawing..??
const drawingSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    rpm: {
        type: String,
        required: true 
    },
    body: {
        type: String,
        required: true
    },
    ratio: {
        type: String,
        required: true
    },
    torque: {
        type: String,
        required: true
    },
    axis: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String
    },
    // this creates a connection between the user who has the drawing and the drawing itself
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Specifies that 'owner' refers to the 'User' model
        required: true,
    },
}, { timestamps: true });

/** @type {DrawingModel} */
// @ts-ignore
const Drawing = mongoose.model('Drawing', drawingSchema);

module.exports = Drawing;