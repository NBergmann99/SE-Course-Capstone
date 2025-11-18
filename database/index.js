const mongoose = require( "mongoose" );
const { config } = require( "../config" );

const { MONGO_URI, DB_NAME } = config;

/**
 * A cached instance of the active mongoose connection.
 * @type {mongoose.Connection | null}
 */
let existingDBConnection = null;

/**
 * Connects to MongoDB using a singleton pattern.
 * Ensures only one connection is created.
 *
 * @returns {Promise<mongoose.Connection>} The active mongoose connection.
 */
const connectDB = async () =>
{
    if ( existingDBConnection )
    {
        console.log( "📦 Using existing MongoDB connection" );
        return existingDBConnection;
    }

    if ( !MONGO_URI )
    {
        throw new Error( "❌ MONGO_URI is missing. Set it in your .env file." );
    }

    try
    {
        console.log( "🔌 Connecting to MongoDB…" );

        const connection = await mongoose.connect( MONGO_URI, {
            dbName: DB_NAME,
        } );

        existingDBConnection = connection.connection;

        console.log( `✅ Connected to MongoDB: ${ existingDBConnection.name }` );

        return existingDBConnection;
    } catch ( error )
    {
        console.error( "❌ MongoDB connection error:", error );
        throw error;
    }
};

/**
 * Disconnects from MongoDB if a connection exists.
 *
 * @returns {Promise<void>}
 */
const disconnectDB = async () =>
{
    if ( !existingDBConnection )
    {
        console.log( "ℹ No existing MongoDB connection to close." );
        return;
    }

    try
    {
        await mongoose.disconnect();
        console.log( "🔌 MongoDB disconnected." );

        existingDBConnection = null;
    } catch ( error )
    {
        console.error( "❌ Error disconnecting MongoDB:", error );
        throw error;
    }
};

module.exports = {
    connectDB,
    disconnectDB,
};
