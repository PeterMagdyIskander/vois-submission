# KYC Multi-Step Form

A dynamic, multi-step Know Your Customer (KYC) form built with React and React Hook Form. The form automatically adapts to JSON configuration, supports multiple field types, and 

## Features

- 🔄 **Dynamic Form Generation**: Automatically creates forms from JSON configuration
- 📋 **Multi-Step Navigation**: Divides questions into manageable steps (3 questions per step)
- ✅ **Form Validation**: Step-by-step validation prevents progression with incomplete data
sessions
- 📱 **Responsive Design**: Mobile-first design with Vodafone-inspired color scheme
- 🎨 **Custom Styling**: Clean, minimal design without external CSS frameworks
- 🔧 **Reusable Components**: Modular architecture for easy maintenance and extension

## Supported Field Types

The form supports the following field types through JSON configuration:

| Field Type | Description | Example |
|------------|-------------|---------|
| `text` | Single-line text input | Name, Email, Phone |
| `radio_buttons` | Single selection from options | Gender, Marital Status |
| `multi_choice` | Multiple selections with min/max limits | Hobbies, Interests |
| `drop_down` | Dropdown selection | Country, State, Category |

## Technology Stack

### Core Libraries

- **React 18+**: Component-based UI library
- **React Hook Form**: Form state management and validation

### Why React Hook Form?

React Hook Form was chosen over traditional `useState` for form management due to several key advantages:

#### Performance Benefits
- **Eliminates Re-renders**: Unlike `useState`, React Hook Form doesn't trigger component re-renders on every keystroke
- **Uncontrolled Components**: Uses refs instead of state, reducing the React render cycle overhead
- **Optimized Validation**: Only validates and re-renders components when necessary

#### Developer Experience
- **Minimal Boilerplate**: Reduces code complexity compared to manual state management
- **Built-in Validation**: Comprehensive validation rules with custom error messages
- **Easy Integration**: Seamless integration with different input types and custom components

#### Comparison: useState vs React Hook Form

```javascript
// Traditional useState approach (causes re-render on every keystroke)
const [formData, setFormData] = useState({});
const handleChange = (field, value) => {
  setFormData(prev => ({ ...prev, [field]: value })); // Re-renders entire form
};

// React Hook Form approach (no re-renders during typing)
const { register, control, handleSubmit } = useForm();
// Only re-renders on validation errors or form submission
```

### Styling

- **Custom SCSS**: Vodafone-inspired color scheme with custom variables
- **No External Frameworks**: Zero dependency on Bootstrap, Tailwind, or other CSS frameworks
- **Mobile-First**: Responsive design using CSS Grid and Flexbox

## Project Structure

```
src/
├── components/
│   ├── FormFields  
│   ├──── FormField.jsx          # Dynamic field renderer
│   ├──── TextInput.jsx          # Text input component
│   ├──── RadioButtons.jsx       # Radio button group component
│   ├──── MultiChoice.jsx        # Multi-select checkbox component
│   ├──── Dropdown.jsx           # Select dropdown component
│   └──── StepIndicator.jsx      # Progress indicator component
├─── KYCForm.jsx                # Main form component
└─── styles.scss                # Component styles
```

## Implementation Decisions

### 1. Component Architecture

**Reusable Field Components**: Each field type is implemented as a separate, reusable component:
- Promotes code reusability and maintainability
- Easier testing and debugging
- Clear separation of concerns

**Dynamic Field Rendering**: The `FormField` component acts as a factory, rendering the appropriate field type based on JSON configuration.

### 2. Multi-Step Logic

**Automatic Step Division**: Forms are automatically divided into steps of 3 questions each:
```javascript
const questionsPerStep = 3;
const totalSteps = Math.ceil(formFields.length / questionsPerStep);
```

**Step Validation**: Users cannot proceed to the next step without completing required fields:
```javascript
const validateCurrentStep = async () => {
  const currentFields = getCurrentStepFields();
  const fieldIds = currentFields.map(field => field.id);
  return await trigger(fieldIds); // React Hook Form validation
};
```

### 3. Validation Strategy

**Multi-Level Validation**:
- **Field-level**: Individual field validation rules
- **Step-level**: Validates all fields in current step before navigation
- **Form-level**: Final validation on submission

**Custom Validation Rules**:
- Required field validation
- Min/max selection limits for multi-choice fields
- Type-specific validation (email, phone, etc.)

### 5. Error Handling

**Graceful Error Management**:
- User-friendly error messages for validation failures

## Configuration

### JSON Field Configuration

```json
[
  {
    "id": "full_name",
    "label": "Full Name",
    "type": "text",
    "required": true
  },
  {
    "id": "gender",
    "label": "Gender",
    "type": "radio_buttons",
    "options": ["Male", "Female", "Other"],
    "required": true
  },
  {
    "id": "hobbies",
    "label": "Hobbies",
    "type": "multi_choice",
    "options": ["Reading", "Traveling", "Sports", "Gaming"],
    "min": 1,
    "max": 3,
    "required": true
  },
  {
    "id": "country",
    "label": "Country of Residence",
    "type": "drop_down",
    "options": ["Egypt", "USA", "Germany", "Other"],
    "required": true
  }
]
```

### Field Properties

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `id` | string | ✅ | Unique field identifier |
| `label` | string | ✅ | Display label for the field |
| `type` | string | ✅ | Field type (text, radio_buttons, multi_choice, drop_down) |
| `required` | boolean | ❌ | Whether field is required (default: false) |
| `options` | array | ❌ | Available options for select/radio/checkbox fields |
| `min` | number | ❌ | Minimum selections for multi_choice fields |
| `max` | number | ❌ | Maximum selections for multi_choice fields |

## Getting Started

### Prerequisites

- Node.js 16+ and npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd kyc-multi-step-form
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Required dependencies**
   ```bash
   npm install react react-dom react-hook-form
   # or
   yarn add react react-dom react-hook-form
   ```

### Development

1. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

2. **Open your browser**
   Navigate to `http://localhost:3000`

### Production Build

1. **Create production build**
   ```bash
   npm run build
   # or
   yarn build
   ```

2. **Serve static files**
   ```bash
   npm install -g serve
   serve -s build
   ```