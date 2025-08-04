import { TextInput } from "./TextInput";
import { RadioButtons } from "./RadioButtons";
import { MultiChoice } from "./MultiChoice";
import { Dropdown } from "./Dropdown";
export 
const FormField = ({ field, register, control, errors }) => {
  switch (field.type) {
    case 'text':
      return <TextInput field={field} register={register} errors={errors} />;
    case 'radio_buttons':
      return <RadioButtons field={field} control={control} errors={errors} />;
    case 'multi_choice':
      return <MultiChoice field={field} control={control} errors={errors} />;
    case 'drop_down':
      return <Dropdown field={field} register={register} errors={errors} />;
    default:
      return null;
  }
};