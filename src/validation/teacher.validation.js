import { object, string, boolean, array, date, number } from "yup";

const objectIdSchema = string()
  .matches(/^[0-9a-fA-F]{24}$/, "Invalid ObjectId");

const degreeSchema = object({
  type: string().required("Degree type is required"),
  school: string().required("School name is required"),
  major: string().required("Major is required"),
  year: number()
    .required("Graduation year is required")
    .min(1900, "Year must be >= 1900")
    .max(new Date().getFullYear(), "Year cannot be in the future"),
  isGraduated: boolean().required(),
});

const teacherValidationSchema = object({
  userId: objectIdSchema.required("userId is required"),

  isActive: boolean().default(true),
  isDeleted: boolean().default(false),

  code: string()
    .required("Teacher code is required")
    .matches(/^[0-9]{10}$/, "Teacher code must be 10 digits"),

  startDate: date().required("startDate is required"),
  endDate: date()
    .nullable()
    .min(
      object().ref("startDate"),
      "endDate must be greater than or equal to startDate"
    ),

  teacherPositions: array()
    .of(objectIdSchema)
    .min(1, "At least one teacher position is required"),

  degrees: array().of(degreeSchema),
});

export default teacherValidationSchema;