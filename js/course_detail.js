$(document).ready(function() {
    // Define the courses with their details
    const courses = {
        "java": {
            name: "Java Programming",
            image: "../assets/images/programs/Java_program.png",  // Fixed: removed extra quote
            curriculum: "1. Basics of Java\n2. Object-Oriented Programming\n3. Java Libraries\n4. Multithreading\n5. File Handling",
            instructor: {
                name: "John Doe",
                image: "../assets/images/people/lecturer_1.jpg",
                background: "Senior Software Engineer specializing in Java development with over 8 years of experience in large-scale enterprise systems.",
                qualifications: "B.Sc. in Computer Science, Certified Java Developer (Oracle Certified Professional)",
                workExperience: "Lead Software Engineer at TechNova Solutions, focused on building scalable Java-based backend services for cloud platforms.",
                education: "Bachelor of Science in Computer Science, Stanford University, 2012"
            },
            schedule: [
                { day: "Monday", time: "10:00 AM - 12:00 PM", course: "Java Basics" },
                { day: "Tuesday", time: "2:00 PM - 4:00 PM", course: "Java Control Structures" },
                { day: "Wednesday", time: "10:00 AM - 12:00 PM", course: "OOP Concepts" },
                { day: "Thursday", time: "2:00 PM - 4:00 PM", course: "Java Multithreading" },
                { day: "Friday", time: "10:00 AM - 12:00 PM", course: "Java File Handling" }
            ]
        },
        "html": {
            name: "HTML Development",
            image: "../assets/images/programs/html_program.png",
            curriculum: "1. Introduction to HTML\n2. Forms and Tables\n3. HTML5 Features\n4. Embedding Multimedia\n5. Accessibility",
            instructor: {
                name: "Jane Smith",
                image: "../assets/images/people/lecturer_2.jpg",
                background: "Web Developer with over 6 years of experience building responsive websites and modern web applications.",
                qualifications: "B.Sc. in Information Technology, Certified HTML5 Developer",
                workExperience: "Senior Web Developer at Creative Web Solutions, specializing in front-end development and UX/UI design.",
                education: "Bachelor of Science in Information Technology, University of Texas, 2014"
            },
            schedule: [
                { day: "Monday", time: "11:00 AM - 1:00 PM", course: "HTML Basics" },
                { day: "Tuesday", time: "3:00 PM - 5:00 PM", course: "HTML Forms" },
                { day: "Wednesday", time: "11:00 AM - 1:00 PM", course: "HTML5 Features" },
                { day: "Thursday", time: "3:00 PM - 5:00 PM", course: "Embedding Multimedia" },
                { day: "Friday", time: "11:00 AM - 1:00 PM", course: "HTML Accessibility" }
            ]
        },
        "css": {
            name: "CSS Styling",
            image: "../assets/images/programs/CSS_program.png",
            curriculum: "1. Introduction to CSS\n2. Styling Text and Colors\n3. Flexbox and Grid\n4. Responsive Design\n5. CSS Animations",
            instructor: {
                name: "Emily Davis",
                image: "../assets/images/people/lecturer_3.jpg",
                background: "Front-End Developer with expertise in modern CSS, responsible for designing highly interactive and visually appealing websites.",
                qualifications: "B.Sc. in Web Development, Certified CSS Developer",
                workExperience: "Lead Front-End Developer at Bright Designs, where she develops responsive and mobile-first websites.",
                education: "Bachelor of Science in Web Development, California Institute of Technology, 2015"
            },
            schedule: [
                { day: "Monday", time: "9:00 AM - 11:00 AM", course: "CSS Basics" },
                { day: "Tuesday", time: "1:00 PM - 3:00 PM", course: "Flexbox & Grid" },
                { day: "Wednesday", time: "9:00 AM - 11:00 AM", course: "Responsive Design" },
                { day: "Thursday", time: "1:00 PM - 3:00 PM", course: "CSS Animations" },
                { day: "Friday", time: "9:00 AM - 11:00 AM", course: "Advanced Styling" }
            ]
        },
        "javascript": {
            name: "JavaScript Development",
            image: "../assets/images/programs/javascript_program.png",
            curriculum: "1. JavaScript Basics\n2. Functions and Events\n3. DOM Manipulation\n4. Asynchronous JavaScript\n5. Working with APIs",
            instructor: {
                name: "David Lee",
                image: "../assets/images/people/lecturer_4.jpg",
                background: "Full-Stack Developer with 7+ years of experience building dynamic web applications using JavaScript and modern frameworks.",
                qualifications: "B.Sc. in Computer Engineering, Certified JavaScript Developer",
                workExperience: "Senior Full-Stack Developer at CodeCraft Solutions, developing high-performance web applications using React and Node.js.",
                education: "Bachelor of Science in Computer Engineering, MIT, 2013"
            },
            schedule: [
                { day: "Monday", time: "10:00 AM - 12:00 PM", course: "JavaScript Basics" },
                { day: "Tuesday", time: "2:00 PM - 4:00 PM", course: "DOM Manipulation" },
                { day: "Wednesday", time: "10:00 AM - 12:00 PM", course: "Async JavaScript" },
                { day: "Thursday", time: "2:00 PM - 4:00 PM", course: "Working with APIs" },
                { day: "Friday", time: "10:00 AM - 12:00 PM", course: "JavaScript Functions & Events" }
            ]
        },

        "python": {
            name: "Python Programming",
            image: "../assets/images/programs/python_program.png",
            curriculum: "1. Python Basics\n2. Functions and Loops\n3. Object-Oriented Programming\n4. File Handling\n5. Data Analysis with Python Libraries",
            instructor: {
                name: "Michael Johnson",
                image: "../assets/images/people/lecturer_5.jpg",
                background: "Data Scientist with a passion for Python programming and its applications in data science and machine learning.",
                qualifications: "M.Sc. in Data Science, Certified Python Developer",
                workExperience: "Lead Data Scientist at DataWorks, where he specializes in building machine learning models and automating data workflows.",
                education: "Master of Science in Data Science, Carnegie Mellon University, 2015"
            },
            schedule: [
                { day: "Monday", time: "11:00 AM - 1:00 PM", course: "Python Basics" },
                { day: "Tuesday", time: "3:00 PM - 5:00 PM", course: "File Handling" },
                { day: "Wednesday", time: "11:00 AM - 1:00 PM", course: "OOP with Python" },
                { day: "Thursday", time: "3:00 PM - 5:00 PM", course: "Data Analysis with Python" },
                { day: "Friday", time: "11:00 AM - 1:00 PM", course: "Advanced Python Libraries" }
            ]
        },

        "dotnet": {
            name: ".NET Framework",
            image: "../assets/images/programs/dotNet-program.png",
            curriculum: "1. Introduction to .NET Framework\n2. C# Basics\n3. Working with .NET Libraries\n4. ASP.NET Core\n5. Web API Development",
            instructor: {
                name: "Sarah Williams",
                image: "../assets/images/people/lecturer_6.jpg",  // Fixed: added missing path prefix
                background: "Senior Software Developer with over 10 years of experience working with the .NET Framework, building scalable enterprise applications.",
                qualifications: "M.Sc. in Software Engineering, Microsoft Certified Solutions Developer (MCSD)",
                workExperience: "Lead Developer at InnovateTech Solutions, focusing on ASP.NET Core and cloud-based applications.",
                education: "Master of Science in Software Engineering, University of Oxford, 2013"
            },
            schedule: [
                { day: "Monday", time: "9:00 AM - 11:00 AM", course: ".NET Framework Basics" },
                { day: "Tuesday", time: "1:00 PM - 3:00 PM", course: "C# Basics" },
                { day: "Wednesday", time: "9:00 AM - 11:00 AM", course: "Working with .NET Libraries" },
                { day: "Thursday", time: "1:00 PM - 3:00 PM", course: "ASP.NET Core" },
                { day: "Friday", time: "9:00 AM - 11:00 AM", course: "Web API Development" }
            ]
        }
    };

    // Get the course from the URL (e.g., ?course=java)
    const urlParams = new URLSearchParams(window.location.search);
    const courseKey = urlParams.get('course') || 'java'; // Default to 'java' if no course is selected

    // Set the course content dynamically
    const course = courses[courseKey];

    if (course) {
        $('#course-name').text(course.name);
        $('#course-image').attr('src', course.image);

        // Replace newlines with <br> for the curriculum
        $('#curriculum-content').html(course.curriculum.replace(/\n/g, '<br>'));

        // Populate instructor details
        $('#instructor-name').text(course.instructor.name);
        $('#instructor-image').attr('src', course.instructor.image);
        $('#instructor-background').text(course.instructor.background);
        $('#instructor-qualifications').text(course.instructor.qualifications);
        $('#instructor-experience').text(course.instructor.workExperience);
        $('#instructor-education').text(course.instructor.education);

        // Populate the schedule table
        let scheduleTableBody = $('#schedule-table tbody');
        scheduleTableBody.empty(); // Clear existing rows
        course.schedule.forEach(function(item) {
            let row = `<tr>
                        <td>${item.day}</td>
                        <td>${item.time}</td>
                        <td>${item.course}</td>
                       </tr>`;
            scheduleTableBody.append(row);
        });
    } else {
        $('#course-name').text('Course Not Found');
    }

    // Hide all tab contents initially, except the first one (e.g., Curriculum)
    $('.tab-content').hide();
    $('#curriculum').show(); // Show the first tab content by default

    // Tab functionality
    $('.tab-link').click(function() {
        // Remove active class from all tabs and tab contents
        $('.tab-link').removeClass('active');
        $('.tab-content').hide();

        // Add active class to clicked tab link and show the corresponding content
        $(this).addClass('active');
        var tabToShow = $(this).attr('data-tab');
        $('#' + tabToShow).show();
    });
});

$(document).ready(function() {
    // FAQ accordion functionality
    $(".faq-question").click(function() {
        // Toggle the display of the answer
        $(this).next(".faq-answer").slideToggle();

        // Close other open answers (optional, for one at a time behavior)
        $(".faq-answer").not($(this).next()).slideUp();
    });
});