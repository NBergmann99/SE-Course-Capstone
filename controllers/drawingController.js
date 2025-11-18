const Drawing = require( '../models/Drawing' );

// this is not used for any db operations just for js-docs types
const User = require( '../models/User' );
const { validateDrawingCredentials, stringify } = require( "../utils/inputValidation" );

/**
 * @typedef {import("express").Request & {user: User.UserDocument}} Request
 * @typedef {import("express").Response & {locals: {user: User.UserDocument}}} Response
 * @typedef {import("express").NextFunction} NextFunction
 */

// drawing_index, drawing_details, drawing_create_get, drawing_create_post, drawing_delete


/**
 * 
 * @param {Request} req 
 * @param {Response} res
 */
// can you see how using async/await look clean ?? 👇
const drawing_index = async ( req, res ) =>
{
    // find all the drawings this user entered
    const user = req.user;
    const drawings = await Drawing.find( { user: user._id } ).sort( { title: 1 } );
    res.status( 200 );
    res.render( 'drawings/index', { user, title: 'All drawings', drawings } );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const drawing_details = async ( req, res ) =>
{
    // find a particular drawing with and id and this user entered
    const user = req.user;
    const id = req.params.id;
    // always validate what you need is present
    if ( !id )
    {
        console.error( `BAD REQUEST ERROR: INVALID ID FOR DRAWING: ${ id }` );
        throw new Error( "BAD REQUEST ERROR" );
    }
    const drawing = await Drawing.find( { id, user: user._id } );
    if ( !drawing )
    {
        console.error( `NOT FOUND ERROR: INVALID DRAWING FOR ID: ${ id }` );
        res.status( 404 );
        res.render( '404', { title: 'Drawing Not Found' } );
        return;
    };
    res.status( 200 );
    res.render( 'drawings/details', { user, drawing, title: 'Drawing Details' } );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const drawing_create_get = async ( req, res ) =>
{
    const user = req.user;
    res.render( 'drawings/create', { user, title: 'Create' } );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const drawing_create_post = async ( req, res ) =>
{
    // always try to validate what you're getting from users, sometimes they are malicious
    if ( !validateDrawingCredentials( req.body ) )
    {
        console.error( `BAD REQUEST ERROR: INVALID drawing_create_post FIELDS: ${ stringify( req.body ) }` );
        throw new Error( 'BAD REQUEST ERROR' );
    }

    const user = req.user;

    // you must attach a user to a drawing they created, unless you want all users to access all drawings, 
    // hence no need foe authentication right..??
    const drawing = new Drawing( {
        // this is the spread operator, look it up (...)
        ...req.body,
        user: user._id,
    } );
    await drawing.save();
    res.status( 201 );
    res.redirect( '/drawings' );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const drawing_delete = async ( req, res ) =>
{
    const id = req.params.id;
    if ( !id )
    {
        console.error( `BAD REQUEST ERROR: INVALID ID FOR DRAWING: ${ id }` );
        throw new Error( "BAD REQUEST ERROR" );
    }
    await Drawing.findByIdAndDelete( id );
    res.status( 200 );
    res.redirect( '/drawings' );
};

module.exports = {
    drawing_index,
    drawing_details,
    drawing_create_get,
    drawing_create_post,
    drawing_delete
};