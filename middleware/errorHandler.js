const { config: {
    NODE_ENV
} } = require( "../config" );
const User = require( "../models/User" );

/**
 * @typedef {Error & { status?: number, statusCode?: number }} ExpressError
 * @typedef {import("express").Request & {user: User.UserDocument | null}} Request
 * @typedef {import("express").Response & {locals: {user: User.UserDocument | null}}} Response
 * @typedef {import("express").NextFunction} NextFunction
 */

/**
 * 
 * @param {ExpressError} err 
 * @param {Request} req 
 * @param {Response} res 
 * @param {NextFunction} next
 */
const errorHandler = ( err, req, res, next ) =>
{
    console.error( "🔥 Server Error:", err );

    const statusCode = err.status || err.statusCode || 500;
    const errMessage = err.message || "INTERNAL SERVER ERROR";
    res.status( statusCode );
    return res.json( {
        message: errMessage,
        error: true,
    })
};

module.exports = { errorHandler };
