const { config: {
    JWT_SECRET,
    JWT_EXPIRES_IN,
} } = require( "../config" );

const jwt = require( "jsonwebtoken" );


/**
 * 
 * @param {string} id 
 * @returns encoded token
 */
const createToken = ( id = "" ) =>
{
    return jwt.sign( { id }, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN
    } );
};

/**
 * 
 * @param {string} token
 * @returns Object with id
 */
const decodeToken = ( token = "" ) =>
{
    const user = jwt.verify( token, JWT_SECRET );
    return {
        id: typeof user === "object" && "id" in user ? user.id : user
    }
};



module.exports = {
    createToken,
    decodeToken
}