const router = require('express').Router();
const c = require('../controllers/monitoringController');

router.get('/incidents', c.listIncidents);
router.get('/stats', c.stats);

module.exports = router;
