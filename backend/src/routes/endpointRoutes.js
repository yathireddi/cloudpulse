const router = require('express').Router();
const c = require('../controllers/endpointController');

router.route('/').get(c.list).post(c.create);
router.route('/:id').get(c.getOne).put(c.update).delete(c.remove);
router.get('/:id/logs', c.logs);

module.exports = router;
