import { object, string, boolean } from 'yup';

const teacherPositionValidationSchema = {
    createTeacherPosition: object({
        name: string()
    .required("Tên vị trí giáo viên là bắt buộc")
    .min(2, "Tên phải ít nhất 2 ký tự")
    .max(100, "Tên không quá 100 ký tự"),

  code: string()
    .required("Mã vị trí giáo viên là bắt buộc")
    .matches(/^[A-Z0-9]+$/, "Mã chỉ được chứa chữ hoa và số")
    .max(20, "Mã không quá 20 ký tự"),

  des: string()
    .max(255, "Mô tả không quá 255 ký tự")
    .nullable(),

  isActive: boolean()
    .required("Trạng thái hoạt động là bắt buộc")
    .default(true),

  isDeleted: boolean()
    .required("Trạng thái xóa là bắt buộc")
    .default(false),
    })
}

export default teacherPositionValidationSchema;