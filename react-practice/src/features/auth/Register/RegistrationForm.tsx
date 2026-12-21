import React from "react";
import dayjs from "dayjs";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  TextField,
  styled,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  FormControl,
  FormHelperText,
  Autocomplete,
} from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { RegistrationSchema, type RegistartionFormValue } from "./RegistrationScheme";

export const StyledTextField = styled(TextField)({
  "& .MuiInputBase-input": { color: "#ffffff" },
  "& .MuiInputLabel-root": { color: "#cbd5e1", fontSize: "14px" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "#475569" },
  "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#94a3b8" },
  "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#06b6d4" },
});

export const StyledFormLabel = styled(FormLabel)({
  color: "#cbd5e1",
  fontSize: "0.95rem",
  "&.Mui-focused": { color: "#06b6d4" },
  "&.Mui-error": { color: "#ef4444" },
});

export const StyledRadio = styled(Radio)({
  color: "#475569",
  "&:hover": { backgroundColor: "rgba(6, 182, 212, 0.08)" },
  "&.Mui-checked": { color: "#06b6d4" },
});

export const StyledFormControlLabel = styled(FormControlLabel)({
  color: "#ffffff",
  "& .MuiFormControlLabel-label": { fontSize: "0.95rem" },
});

const datePickerSx = {
  "& .MuiInputBase-input, & .MuiPickersInputBase-root": { color: "#ffffff", fontSize: "0.95rem" },
  "& .MuiSvgIcon-root": { color: "#cbd5e1" },
  "&:hover .MuiSvgIcon-root, & .Mui-focused .MuiSvgIcon-root": { color: "#06b6d4" },
  "& .MuiInputLabel-root": { color: "#cbd5e1", fontSize: "0.95rem" },
  "& .MuiInputLabel-root.Mui-focused": { color: "#06b6d4" },
  "& .MuiInputLabel-root.Mui-error": { color: "#ef4444" },
  "& .MuiFormHelperText-root": { fontSize: "0.75rem" },
  "& .MuiOutlinedInput-notchedOutline, & .MuiPickersOutlinedInput-notchedOutline": { borderColor: "#475569" },
  "&:hover .MuiOutlinedInput-notchedOutline, &:hover .MuiPickersOutlinedInput-notchedOutline": { borderColor: "#94a3b8" },
  "& .Mui-focused .MuiOutlinedInput-notchedOutline, & .Mui-focused .MuiPickersOutlinedInput-notchedOutline": { borderColor: "#06b6d4" },
  "& .Mui-error .MuiOutlinedInput-notchedOutline, & .Mui-error .MuiPickersOutlinedInput-notchedOutline": { borderColor: "#ef4444" },
};

const stateOptions = [
  { id: 1, label: "Karnataka" },
  { id: 2, label: "West Bengal" },
  { id: 3, label: "Kerala" },
];

export default function RegistrationForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, touchedFields, dirtyFields, isSubmitted, isSubmitting },
  } = useForm<RegistartionFormValue>({
    resolver: yupResolver(RegistrationSchema),
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      gender: "",
      dob: undefined, // ✅ Don't default to today's date if there's a min-age check
      age: undefined,
      address: "",
      state: "",
      zipcode: undefined,
    },
  });

  const getError = (field: keyof RegistartionFormValue) => {
    const isTouchedAndDirty = touchedFields[field] && dirtyFields[field];
    if (errors[field] && (isTouchedAndDirty || isSubmitted)) {
      return errors[field]?.message;
    }
    return undefined;
  };

  const onSubmit = (data: RegistartionFormValue) => {
    console.log("Form Submitted Successfully:", data);
  };

  // Logs any hidden validation errors in console if submit is blocked
  const onInvalid = (validationErrors: unknown) => {
    console.log("Validation Blocked Submit:", validationErrors);
  };

  const id = React.useId();

  return (
    <form onSubmit={handleSubmit(onSubmit, onInvalid)} className="form">
      <h4 className="form-heading">Registration Form</h4> <span></span>

      <StyledTextField
        label="First Name"
        variant="outlined"
        {...register("firstName")}
        error={Boolean(getError("firstName"))}
        helperText={getError("firstName")}
      />

      <StyledTextField
        label="Last Name"
        variant="outlined"
        {...register("lastName")}
        error={Boolean(getError("lastName"))}
        helperText={getError("lastName")}
      />

      <StyledTextField
        label="Email"
        variant="outlined"
        {...register("email")}
        error={Boolean(getError("email"))}
        helperText={getError("email")}
      />

      <StyledTextField
        label="Mobile No"
        variant="outlined"
        {...register("phone")}
        error={Boolean(getError("phone"))}
        helperText={getError("phone")}
      />

      {/* 1. FIXED: Connected Gender RadioGroup with Controller & FormHelperText */}
      <FormControl component="fieldset" error={Boolean(getError("gender"))}>
        <StyledFormLabel id={`${id}-label`}>Gender</StyledFormLabel>
        <Controller
          name="gender"
          control={control}
          render={({ field }) => (
            <RadioGroup
              row
              aria-labelledby={`${id}-label`}
              {...field}
              onChange={(e) => {
                field.onChange(e);
                field.onBlur();
              }}
            >
              <StyledFormControlLabel value="female" control={<StyledRadio />} label="Female" />
              <StyledFormControlLabel value="male" control={<StyledRadio />} label="Male" />
              <StyledFormControlLabel value="other" control={<StyledRadio />} label="Other" />
            </RadioGroup>
          )}
        />
        {getError("gender") && (
          <FormHelperText sx={{ fontSize: "0.75rem", ml: 0 }}>
            {getError("gender")}
          </FormHelperText>
        )}
      </FormControl>

      {/* 2. FIXED: Connected DatePicker with Controller */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <Controller
          name="dob"
          control={control}
          render={({ field }) => (
            <DatePicker
              label="Date of Birth"
              format="DD/MM/YYYY"
              disableFuture
              value={field.value ? dayjs(field.value) : null}
              onChange={(newValue) => {
                field.onChange(newValue ? newValue.toDate() : null);
                field.onBlur();
              }}
              slotProps={{
                textField: {
                  fullWidth: true,
                  error: Boolean(getError("dob")),
                  helperText: getError("dob"),
                  onBlur: field.onBlur,
                  sx: datePickerSx,
                },
              }}
            />
          )}
        />
      </LocalizationProvider>

      <StyledTextField
        label="Age"
        type="number"
        variant="outlined"
        {...register("age")}
        error={Boolean(getError("age"))}
        helperText={getError("age")}
      />

      <StyledTextField
        label="Address"
        variant="outlined"
        {...register("address")}
        error={Boolean(getError("address"))}
        helperText={getError("address")}
      />

      {/* 3. FIXED: Matched object option in stateOptions with string value in form */}
      <Controller
        name="state"
        control={control}
        render={({ field: { onChange, onBlur, value } }) => (
          <Autocomplete
            disablePortal
            options={stateOptions}
            getOptionLabel={(option) => (typeof option === "string" ? option : option.label)}
            isOptionEqualToValue={(option, val) => option.label === val.label}
            value={stateOptions.find((item) => item.label === value) || null}
            onChange={(_, newValue) => {
              onChange(newValue ? newValue.label : "");
              onBlur();
            }}
            onBlur={onBlur}
            sx={{
              "& .MuiAutocomplete-popupIndicator, & .MuiAutocomplete-clearIndicator": { color: "#cbd5e1" },
              "&:hover .MuiAutocomplete-popupIndicator, & .Mui-focused .MuiAutocomplete-popupIndicator": { color: "#06b6d4" },
            }}
            slotProps={{
              paper: {
                sx: { bgcolor: "#0f172a", color: "#ffffff", border: "1px solid #334155", fontSize: "0.95rem" },
              },
              listbox: {
                sx: {
                  "& .MuiAutocomplete-option": {
                    fontSize: "0.95rem",
                    "&:hover": { bgcolor: "rgba(6, 182, 212, 0.12)" },
                    '&[aria-selected="true"]': { bgcolor: "rgba(6, 182, 212, 0.24)" },
                  },
                },
              },
            }}
            renderInput={(params) => (
              <StyledTextField
                {...params}
                label="State"
                error={Boolean(getError("state"))}
                helperText={getError("state")}
              />
            )}
          />
        )}
      />

      <StyledTextField
        label="Zipcode"
        type="number"
        variant="outlined"
        {...register("zipcode")}
        error={Boolean(getError("zipcode"))}
        helperText={getError("zipcode")}
      />

      <div className="button-field full-grid">
        <button type="submit" disabled={isSubmitting} className="btn full primary-btn">
          {isSubmitting ? "Submitting ..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
