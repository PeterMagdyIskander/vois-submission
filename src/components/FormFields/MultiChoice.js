import { Controller } from 'react-hook-form';

export const MultiChoice = ({ field, control, errors }) => (
  <div className="form-group">
    <label className="form-label">
      {field.label} {field.required && <span className="required">*</span>}
      {field.min && field.max && (
        <span className="hint"> (Select {field.min}-{field.max} options)</span>
      )}
    </label>
    <Controller
      name={field.id}
      control={control}
      rules={{
        required: field.required ? `${field.label} is required` : false,
        validate: (value) => {
          if (field.min && (!value || value.length < field.min)) {
            return `Please select at least ${field.min} option(s)`;
          }
          if (field.max && value && value.length > field.max) {
            return `Please select at most ${field.max} option(s)`;
          }
          return true;
        }
      }}
      render={({ field: { onChange, value = [] } }) => (
        <div className="checkbox-group">
          {field.options.map((option) => (
            <label key={option} className="checkbox-label">
              <input
                type="checkbox"
                checked={value.includes(option)}
                onChange={(e) => {
                  if (e.target.checked) {
                    onChange([...value, option]);
                  } else {
                    onChange(value.filter(v => v !== option));
                  }
                }}
                className="checkbox-input"
              />
              <span className="checkbox-custom"></span>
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