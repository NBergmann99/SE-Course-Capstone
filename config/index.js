require( "dotenv" ).config();

/**
 * @typedef {Object} Config
 * @property {string} MONGO_URI
 * @property {string} COOKIE_KEY
 * @property {string} JWT_SECRET
 * @property {string|number} PORT
 * @property {import("jsonwebtoken").SignOptions["expiresIn"]} JWT_EXPIRES_IN
 * @property {string} DB_NAME
 * @property {"development"|"production"} NODE_ENV
 */

const config = {
    COOKIE_KEY: process.env.COOKIE_KEY || "",
    MONGO_URI: process.env.MONGO_URI || "",
    JWT_SECRET: process.env.JWT_SECRET || "",
    PORT: process.env.PORT || 3000,
    JWT_EXPIRES_IN: /** @type {import("jsonwebtoken").SignOptions["expiresIn"]} */ (process.env.JWT_EXPIRES_IN || "7d"),
    DB_NAME: process.env.DB_NAME || "precision_tooling",
    NODE_ENV: /** @type {"development" | "production"} */ (
        process.env.NODE_ENV === "production" ? "production" : "development"
    )
};

/**
 * Validate configuration
 * @param {Config} config
 */
const validateConfig = ( config ) =>
{
    for ( const key in config )
    {
        /** @type {keyof Config} */
        const k = /** @type {any} */ ( key );

        if ( !config[ k ] )
        {
            throw new Error(
                `REQUIRED KEY "${ k }" IS MISSING OR FALSY IN .env. Received: ${ config[ k ] }`
            );
        }
    }
};

validateConfig( config );

module.exports = {
    config,
    validateConfig,
};
