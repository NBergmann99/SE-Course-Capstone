const User = require( '../models/User' );
const { decodeToken } = require( "../utils/security" );

/**
 * @typedef {import("express").Request & {user: null | User.UserDocument}} Request
 * @typedef {import("express").Response & {locals: {user: null | User.UserDocument}}} Response
 * @typedef {import("express").NextFunction} NextFunction
 */

/**
 * 
 * @param {Request} req 
 * @param {Response} res 
 * @param {NextFunction} next 
 */
const requireAuth = async ( req, res, next ) =>
{

    const token = req.cookies.jwt;
    if ( !token )
    {
        res.locals.user = null;
        console.error( "AUTHENTICATION ERROR: MISSING TOKEN" );
        // without extra info so malicious users cannot tell
        return res.redirect('/login')
    }
    // check that json web-token exists and is verified, wrap with try/catch for obvious reasons
    try
    {
        const { id } = decodeToken( token );
        const user = await User.findById( id );
        if ( !user )
        {
            throw "USER NOT FOUND IN DB";
        };
        // attach to request
        req.user = user;
        // attach to locals of response to be used with templates
        res.locals.user = user;
        // move to the next handler
        next();
    } catch ( error )
    {
        console.error( "AUTHENTICATION ERROR: ", error );
        return res.redirect( '/login' )
    }
};

module.exports = { requireAuth };