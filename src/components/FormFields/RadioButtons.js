import { Controller } from 'react-hook-form';

export const RadioButtons = ({ field, control, errors }) => (
  <div className="form-group">
    <label className="form-label">
      {field.label} {field.required && <span className="required">*</span>}
    </label>
    <Controller
      name={field.id}
      control={control}
      rules={{ required: field.required ? `${field.label} is required` : false }}
      render={({ field: { onChange, value } }) => (
        <div className="radio-group">
          {field.options.map((option) => (
            <label key={option} className="radio-label">
              <input
                type="radio"
                value={option}
                checked={value === option}
                onChange={() => onChange(option)}
                className="radio-input"
              />
              <span className="radio-custom"></span>
              {option}
            </label>
          ))}
        </div>
      )}
    />
    {errors[field.id] && (
      <span className="error-message">{errors[field.id].message}</span>
    )}
  </div>
);