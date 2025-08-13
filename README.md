# DSC102 Course Management System

A web-based course management system built for educational institutions to showcase courses, manage registrations, and handle student inquiries.

## 🚀 Features

- **Course Catalog**: Browse available programming courses (Java, Python, HTML, CSS, JavaScript, .NET)
- **Course Details**: View detailed curriculum, instructor information, and schedules
- **Student Registration**: Register for courses with validation
- **Lead Management**: Admin panel to view, edit, and delete student registrations
- **Responsive Design**: Mobile-friendly interface
- **FAQ Section**: Common questions and answers for each course

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript, jQuery
- **Backend**: PHP
- **Data Storage**: JSON files (file-based system)
- **Server**: Apache (XAMPP)

## 📋 Prerequisites

- **XAMPP** (or any Apache + PHP environment)
- Web browser (Chrome, Firefox, Safari, etc.)

## 🔧 Installation & Setup

### Method 1: Using XAMPP htdocs (Recommended)

1. **Download and Install XAMPP**
   ```
   Download from: https://www.apachefriends.org/
   ```

2. **Copy Project to htdocs**
   ```
   Copy the entire "DSC102 Project" folder to:
   C:\xampp\htdocs\DSC102 Project\
   ```

3. **Start XAMPP Services**
    - Open XAMPP Control Panel
    - Start **Apache** service
    - MySQL is not required for this project

4. **Access the Application**
   ```
   Open browser and navigate to:
   http://localhost/DSC102%20Project/pages/registeration-page.html
   ```

### Method 2: Custom Directory Setup

1. **Configure Apache Document Root**
    - Open XAMPP Control Panel
    - Click "Config" → "Apache (httpd.conf)"
    - Change `DocumentRoot` to your project path
    - Restart Apache

2. **Access via localhost**
   ```
   http://localhost/pages/registeration-page.html
   ```

## 📁 Project Structure

```
DSC102 Project/
├── 📁 pages/
│   ├── registeration-page.html    # Main registration page
│   ├── course_detail.html         # Course details page
│   └── success.html               # Registration success page
├── 📁 css/
│   ├── registeration-page.css     # Styling for registration
│   ├── course_detail.css          # Styling for course details
│   └── nav-header.css             # Navigation styling
├── 📁 js/
│   ├── main_page.js               # Main JavaScript functions
│   └── course_detail.js           # Course detail functionality
├── 📁 assets/
│   └── 📁 images/                 # Course and instructor images
├── 📁 php/ (or root directory)
│   ├── form_submission.php        # Handle registration form
│   ├── get_leads.php              # Retrieve all registrations
│   ├── edit_lead.php              # Edit registration data
│   ├── delete_lead.php            # Delete registration
│   └── leads.json                 # Student registration data
└── README.md
```

## 🎯 How to Use

### For Students:
1. **Browse Courses**: Visit the main page to see available courses
2. **View Details**: Click on courses to see curriculum, instructors, and schedules
3. **Register**: Fill out the registration form with your details
4. **Confirmation**: Receive confirmation after successful registration

### For Administrators:
1. **View Registrations**: Access `get_leads.php` to see all registrations
2. **Manage Data**: Use edit and delete functionalities through the PHP files

## 📊 Data Storage

This project uses **JSON file-based storage** instead of a traditional database:

- **Location**: `leads.json` file in the PHP directory
- **Format**: JSON array containing student registration objects
- **Benefits**: Simple, portable, no database setup required
- **Suitable for**: Small to medium-scale educational projects

### Sample Data Structure:
```json
[
    {
        "name": "John Doe",
        "age": "25",
        "email": "john@example.com",
        "course": "Java Programming",
        "duration": "3 months"
    }
]
```

## ⚠️ Important Notes

### 🖥️ Local Environment Only
- **This project runs only on local servers (XAMPP/WAMP/MAMP)**
- **Requires Apache + PHP to function properly**
- **Cannot run by simply opening HTML files in browser**
- **PHP files need server processing for form submissions**

### 🔒 Security Considerations
- **Not production-ready**: Lacks security features for live deployment
- **File permissions**: Ensure web server can read/write to `leads.json`
- **Input validation**: Basic validation implemented, enhance for production use

## 🐛 Troubleshooting

### Common Issues:

1. **"Course Not Found" Error**
    - Check `course_detail.js` for syntax errors
    - Ensure jQuery is loaded properly

2. **Form Submission Not Working**
    - Verify Apache is running in XAMPP
    - Check if PHP files are in correct directory
    - Ensure `leads.json` has write permissions

3. **Images Not Loading**
    - Verify image paths in `course_detail.js`
    - Check if images exist in `assets/images/` folder

4. **Console Errors**
    - Open browser Developer Tools (F12)
    - Check Console tab for JavaScript errors
    - Verify all file paths are correct

## 🎓 Academic Purpose

This project was developed for **DSC102 course** as an educational web development project demonstrating:
- Frontend web development skills
- Backend PHP programming
- File-based data management
- Form handling and validation
- Responsive web design principles

## 📝 License

This project is for educational purposes only.

## 👨‍💻 Developer

Created as part of DSC102 coursework - Web Development Fundamentals

---

**Note**: Remember to start XAMPP Apache service before accessing the application!