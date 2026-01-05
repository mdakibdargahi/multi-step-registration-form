# Multi-Step Registration Form

A modern, user-friendly multi-step registration form built with React. This form guides users through a structured registration process with validation, progress tracking, and a clean summary view.

## 🚀 Features

### **Form Steps**
1. **Personal Information**
   - Full name input
   - Email address with validation
   - Phone number input

2. **Account Details**
   - Username selection
   - Password creation with confirmation
   - Security question and answer

3. **Preferences**
   - Newsletter subscription toggle
   - Theme preference selection (Light/Dark/Auto)
   - Notifications enable/disable

4. **Summary**
   - Review all entered information
   - Final confirmation before submission

### **Core Functionality**
- ✅ Progress indicator showing current step
- ✅ Step-by-step validation
- ✅ Ability to navigate back to previous steps
- ✅ Form data persistence using localStorage
- ✅ Responsive design
- ✅ Form reset capability
- ✅ Success confirmation screen

## 🛠️ Technologies Used

- **React 18** - Frontend library
- **JavaScript (ES6+)** - Programming language
- **CSS3** - Styling
- **HTML5** - Markup structure

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm or yarn package manager

### Steps
1. Clone the repository:
```bash
git clone https://github.com/mdakibdargahi/multi-step-registration-form.git
cd multi-step-registration-form
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
multi-step-registration-form/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── ProgressIndicator.js
│   │   └── steps/
│   │       ├── PersonalInfo.js
│   │       ├── AccountDetails.js
│   │       ├── Preferences.js
│   │       └── Summary.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
├── README.md
└── ...
```

## 🔧 Development Phases

This project was built using a phased "dumb-first" approach:

### Phase 1: Basic Structure
- Created basic component structure
- Implemented simple step navigation
- Built placeholder components for each step
- No state management or validation

### Phase 2: State Management
- Lifted state up to parent component
- Passed state and handlers as props
- Maintained minimal validation

### Phase 3: Validation
- Added validation for each step
- Implemented error messaging
- Disabled Next button on validation errors

### Phase 4: Polish & Features
- Completed all form components
- Added localStorage persistence
- Implemented form reset functionality
- Added success confirmation screen

## 📝 Form Validation Rules

### Step 1: Personal Information
- **Name**: Required field
- **Email**: Required, must be valid email format
- **Phone**: Required field

### Step 2: Account Details
- **Username**: Required field
- **Password**: Required, minimum 6 characters
- **Confirm Password**: Must match password
- **Security Question**: Optional field

### Step 3: Preferences
- All fields are optional with sensible defaults

## 🎨 Styling Features

- Clean, modern interface with consistent spacing
- Color-coded progress indicator
- Responsive design for mobile and desktop
- Form validation styling (error states)
- Accessible form controls
- Hover and focus states for interactive elements

## 🔄 State Management

The form uses React's `useState` hook for state management with the following structure:

```javascript
{
  // Step 1
  name: '',
  email: '',
  phone: '',
  
  // Step 2
  username: '',
  password: '',
  confirmPassword: '',
  securityQuestion: '',
  securityAnswer: '',
  
  // Step 3
  newsletter: false,
  theme: 'light',
  notifications: true,
}
```

### Data Persistence
- Form data is automatically saved to `localStorage`
- Data persists across page refreshes
- Clear option available via reset button
- Automatic cleanup on successful submission

## 🧪 Testing the Form

### Test Cases
1. **Navigation**
   - Click Next/Back buttons to move between steps
   - Progress indicator updates correctly
   - Cannot proceed with invalid data

2. **Validation**
   - Try submitting empty fields
   - Test invalid email formats
   - Test password mismatch
   - Verify error messages appear

3. **Persistence**
   - Refresh page mid-form
   - Check data is preserved
   - Test reset functionality

4. **Submission**
   - Complete all steps
   - Review summary
   - Submit and see success message

## 📱 Responsive Design

The form is fully responsive and works on:
- **Desktop**: Full-width form with comfortable spacing
- **Tablet**: Adjusted layout with optimized spacing
- **Mobile**: Stacked elements, touch-friendly controls

## 🔮 Future Enhancements

Potential improvements for future versions:

1. **Backend Integration**
   - API integration for actual registration
   - Database storage
   - Email verification

2. **Enhanced Features**
   - Password strength indicator
   - Username availability check
   - Profile picture upload
   - Social media registration options

3. **UI/UX Improvements**
   - Animations between steps
   - Dark mode support
   - Internationalization (i18n)
   - Accessibility improvements (ARIA labels)

4. **Testing**
   - Unit tests with Jest
   - Integration tests
   - End-to-end testing with Cypress

## 🐛 Troubleshooting

### Common Issues

1. **Form not saving data**
   - Check browser localStorage support
   - Verify no ad-blockers interfering
   - Check console for errors

2. **Validation not working**
   - Ensure all required fields are filled
   - Check email format
   - Verify passwords match

3. **Styling issues**
   - Clear browser cache
   - Check CSS file is loaded
   - Verify class names match

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style
- Add comments for complex logic
- Update documentation as needed
- Test changes thoroughly

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Built as a demonstration of React form handling
- Designed with user experience in mind
- Inspired by modern web application patterns

## 📧 Contact

For questions or feedback, please open an issue in the GitHub repository.

---

**Happy Registering!** 🎉