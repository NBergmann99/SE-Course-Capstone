// this is not used for any db operations just for js-docs types
const Drawing = require( '../models/Drawing' );

const stringify = ( /** @type {any} */ value ) =>
{
    return JSON.stringify( value, null, 2 );
};

/**
 * Validates user email and password
 * @param {string} email 
 * @param {string} password 
 * @returns boolean of it fields are valid or not
 */
const validateUserCredentials = ( email, password ) =>
{
    if ( !email || !password )
    {
        return false;
    };
    return true;
}
/**
 * Validates creating a drawing
 * @param {Drawing.DrawingDocument} createDrawingBody 
 * @returns boolean of it fields are valid or not
 */
const validateDrawingCredentials = ( createDrawingBody ) =>
{
    // implement this accordingly, you can manually do this or use a package like Zod (https://zod.dev/)
    // you can access filed by doing a createDrawingBody. or createDrawingBody[""]
    return true;
}

module.exports = {
    stringify,
    validateUserCredentials,
    validateDrawingCredentials,
}