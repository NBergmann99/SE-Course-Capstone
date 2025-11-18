// @ts-nocheck
const { Router } = require( 'express' );
const router = Router();
const drawingController = require( '../controllers/drawingController' );
const { requireAuth } = require( "../middleware/requireAuth" );


//drawing routes
router.get( '/drawings', requireAuth, drawingController.drawing_index );
router.post( '/drawings', requireAuth, drawingController.drawing_create_post );
router.get( '/drawings/create', requireAuth, drawingController.drawing_create_get );
router.get( '/drawings/:id', requireAuth, drawingController.drawing_details );
router.delete( '/drawings/:id', requireAuth, drawingController.drawing_delete );

module.exports = router;