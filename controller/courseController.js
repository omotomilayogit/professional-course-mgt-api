let courses = [
    { id: 1, name: 'Anatomy'},
    { id: 2, name: 'Biochemisty'}
];

//Get all Courses
function getCourses(req, res){
    res.status(200).json({
        success: true,
        count: courses.length,
        data: courses
    });
}

// Get Single Course
function getCourse(req, res, next){
    const courseId = parseInt(req.params.id);

    const course = courses.find((c) => c.id === courseId)

    if (!course) {
        return next(new Error('Course not found'));
    }

    res.status(200).json({
        success: true,
        data: course
    });
}

//Create Course
function createCourse(req, res){
    const { id, name, course } = req.body;

    if(!id || !name) {
        return res.status(400).json({
            success: false, 
            message:'ID and Name are required'
        });
    }


    const newCourse = {
        id,
        name
    };
    
    courses.push(newCourse);
    
    res.status(201).json({
        success:true,
        message: 'Course Created Successfully',
        data: newCourse,
    });
}


//Delete Course
function deleteCourse(req, res, next){
    const courseId = parseInt(req.params.id);

//     const courseExists = courses.find((c) => c.id === courseId)
//     if(!courseExists) {
//         return next(new Error('Course not found'));
//     }

const index = courses.findIndex((c) => c.id === courseId);
    if (index === -1) {
        return next(new Error('Course not found'));
    }
    courses.splice(index, 1)

res.status(200).json({
    success: true,
    message: 'Course deleted successfully'
    });
}

module.exports = {
    getCourses, 
    getCourse,
    createCourse, 
    deleteCourse
}