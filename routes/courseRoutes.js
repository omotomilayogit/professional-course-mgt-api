const express = require('express');

const router = express.Router();

const {
    getCourses,
    getCourse,
    createCourse,
    deleteCourse,
} = require('../controller/courseController');

router.get('/', getCourses);
router.get('/:id', getCourse);
router.post('/', createCourse);
router.delete('/:id', deleteCourse);

module.exports = router;