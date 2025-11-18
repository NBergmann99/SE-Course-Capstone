const express = require( 'express' );
require( "express-async-errors" );
const cookieParser = require( 'cookie-parser' );
const helmet = require( 'helmet' );
const morgan = require( 'morgan' );
const drawingRoutes = require( './routes/drawingRoutes' );
const authRoutes = require( './routes/authRoutes' );
const { requireAuth } = require( './middleware/requireAuth' );
const { connectDB } = require( "./database" );
const { config: {
    PORT,
    NODE_ENV,
} } = require( "./config" );
const { errorHandler } = require( "./middleware/errorHandler" );

// important to auto catch errors thrown anywhere with/without try/catch see controllers
// @ts-ignore

// is express - async - errors a middleware, how do i use helmet btw ??

//express app
const app = express();


// @ts-ignore
//middleware
app.use( helmet( {
    contentSecurityPolicy: {
        useDefaults: true,
        directives: {
            "script-src": [ "'self'", "'unsafe-inline'" ],
        },
    },
} ) ); // helmet is a security middleware package used for other security attacks, good practice
app.use( morgan( NODE_ENV === "development" ? "dev" : "tiny" ) ); // morgan is a middleware package for logging requests
app.use( express.static( 'public' ) );
app.use( express.urlencoded( { extended: true } ) ); //for accepting form data
app.use( express.json() );
app.use( cookieParser() );




//register view engine
app.set( 'view engine', 'ejs' );

//routes

// app.get( '{/*path}', checkUser );//always checking is user is present/logged in <== this does'nt work the way you think it might
app.get( '/',
    ( req, res ) =>
    {
        // @ts-ignore
        if ( req.user )
        {
            return res.render( 'home' );
        } else
        {
            res.redirect( "/login" );
        }
    } );//this view is pre-login
// @ts-ignore
// app.get( '/drawings', requireAuth );//this is rendering a view of the protected drawings route <== will not work as expected
// @ts-ignore
app.get( '/about', ( req, res ) =>
{
    res.render( 'about', { title: 'About' } );
} );
app.use( drawingRoutes );
app.use( authRoutes );//primary route handling function. I guess if I combine routes into one file, I would just reference to use one file instead of calling app.use('/drawings', drawingRoutes);

//404 page- .use is going to file regardless, so it's important to put this last
// @ts-ignore
app.use( ( req, res ) =>
{
    res.status( 404 ).render( '404', { title: 'Home' } );
} );

// error handler middleware
// @ts-ignore
app.use( errorHandler );

/**
 * Starts the application:
 * - Connects to MongoDB
 * - Begins listening for incoming HTTP requests
 *
 * @returns {Promise<void>}
 */
const startApp = async () =>
{
    try
    {
        // Connect to database
        await connectDB();
        console.log( "📦 Database connection established." );

        // Start server
        app.listen( PORT, () =>
        {
            console.log( `🚀 Server running at http://localhost:${ PORT }` );
        } );
    } catch ( error )
    {
        console.error( "❌ Failed to start application:", error );
        process.exit( 1 ); // Exit to avoid running a broken server
    }
};

// call start app to actually start the app
startApp();


module.exports = {
    startApp
};