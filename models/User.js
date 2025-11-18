const mongoose = require( 'mongoose' );
const bcrypt = require( 'bcrypt' );
const { isEmail } = require( 'validator' );

/** @typedef {mongoose.Document & { email: string; password: string }} UserDocument */
/** @typedef {mongoose.Model<UserDocument> & { login(email: string, password: string): Promise<UserDocument> }} UserModel */


/**
 * @param {string} email
 * @param {string} password
 * @returns {Promise<UserDocument>}
 * @this {mongoose.Model<UserDocument>}
 */
async function login ( email, password )
{
    const user = await this.findOne( { email } );
    if ( !user ) throw new Error( 'incorrect email' );
    const auth = await bcrypt.compare( password, user.password );
    if ( !auth ) throw new Error( 'incorrect password' );
    return user;
}

const userSchema = new mongoose.Schema( {
    email: {
        type: String,
        required: [ true, 'Please enter an email' ],
        unique: true,
        lowercase: true,
        validate: [ isEmail, 'Please enter a valid email' ]
    },
    password: {
        type: String,
        required: [ true, 'Password invalid' ],
        minlength: [ 6, 'Password must have at least 6 characters' ]
    }
} );

// Hash password before saving
userSchema.pre( 'save', async function ( next )
{
    const salt = await bcrypt.genSalt();
    this.password = await bcrypt.hash( this.password, salt );
    next();
} );

// Assign the static method
userSchema.statics.login = login;

/** @type {UserModel} */
// @ts-ignore
const User = mongoose.model( 'User', userSchema );

module.exports = User;
