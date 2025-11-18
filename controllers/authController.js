// this is destructuring
const { config: {
    COOKIE_KEY,
    JWT_EXPIRES_IN
} } = require( "../config" );
const User = require( '../models/User' );
const { fromJwtDaysToMilliseconds } = require( "../utils/conversions" );
const { stringify, validateUserCredentials } = require( "../utils/inputValidation" );
const { createToken } = require( "../utils/security" );

// this is called js-docs, you must have seen it used in different places,
// it provides type safety while using javascript
// please look it up
/**
 * @typedef {import("express").Request & {user: User.UserDocument | null}} Request
 * @typedef {import("express").Response & {locals: {user: User.UserDocument | null}}} Response
 * @typedef {import("express").NextFunction} NextFunction
 */


/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const signup_get = async ( req, res ) =>
{
    res.render( 'signup' );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const login_get = async  ( req, res ) =>
{
    res.render( 'login' );
};


/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const signup_post = async ( req, res ) =>
{
    const { email, password } = req.body;
    // you *MUST* validate user inputs manually 
    // (here (simple logic) or by a middleware (your middleware/express-validators package)) 
    // and/or dynamically (with 3rd party libraries like Zod (https://zod.dev/), Joi, etc)
    // also..., we can safely not use try/catch as we use express-async-errors package
    if ( !validateUserCredentials( email, password ) )
    {
        console.error( `BAD REQUEST ERROR: INVALID signup_post FIELDS: ${ stringify( req.body ) }` );
        throw new Error( 'BAD REQUEST ERROR' );
    }
    const user = await User.create( { email, password } );
    const token = createToken( user.id );
    // COOKIE_KEY replaced with actually key and stored from config from .env
    // because malicious users should'nt know hat key
    res.cookie( COOKIE_KEY, token, { httpOnly: true, maxAge: fromJwtDaysToMilliseconds( JWT_EXPIRES_IN ) } );
    res.status( 201 ).json( {
        user,
        error: false,
    } );
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const login_post = async ( req, res ) =>
{
    const { email, password } = req.body;
    if ( !validateUserCredentials( email, password ) )
    {
        console.error( `BAD REQUEST ERROR: INVALID login_post FIELDS: ${ stringify( req.body ) }` );
        throw new Error( 'BAD REQUEST ERROR' );
    }

    const user = await User.login( email, password );
    const token = createToken( user._id );
    // COOKIE_KEY replaced with actually key and stored from config from .env 
    // because malicious users should'nt know hat key
    res.cookie( COOKIE_KEY, token, { httpOnly: true, maxAge: fromJwtDaysToMilliseconds( JWT_EXPIRES_IN ) } );
    return res.status( 200 ).json( {
        user,
        error: false,
    })
};

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 */
const logout_get = async ( req, res ) =>
{
    // COOKIE_KEY replaced with actually key and stored from config from .env
    // because malicious users should'nt know hat key
    req.user = null;
    res.cookie( COOKIE_KEY, '', { maxAge: 1 } );
    res.redirect( '/' );
};


module.exports = {
    signup_get,
    login_get,
    signup_post,
    login_post,
    logout_get,
}

