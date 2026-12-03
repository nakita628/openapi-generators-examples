import { type } from 'arktype'

export const BadRequestSchema = type({ 'message?': 'string' })

export type BadRequestSchema = typeof BadRequestSchema.infer

export const CredentialsSchema = type({ 'district_username?': 'string' })

export type CredentialsSchema = typeof CredentialsSchema.infer

export const DistrictSchema = type({
  'id?': 'string',
  'mdr_number?': 'string | null',
  'name?': 'string',
})

export type DistrictSchema = typeof DistrictSchema.infer

export const NameSchema = type({
  'first?': 'string | null',
  'last?': 'string | null',
  'middle?': 'string | null',
})

export type NameSchema = typeof NameSchema.infer

export const DistrictAdminSchema = type({
  'district?': 'string',
  'email?': 'string',
  'id?': 'string',
  'name?': NameSchema,
  'title?': 'string | null',
})

export type DistrictAdminSchema = typeof DistrictAdminSchema.infer

export const DistrictAdminResponseSchema = type({ 'data?': DistrictAdminSchema })

export type DistrictAdminResponseSchema = typeof DistrictAdminResponseSchema.infer

export const DistrictAdminsResponseSchema = type({ 'data?': type(DistrictAdminSchema).array() })

export type DistrictAdminsResponseSchema = typeof DistrictAdminsResponseSchema.infer

export const DistrictResponseSchema = type({ 'data?': DistrictSchema })

export type DistrictResponseSchema = typeof DistrictResponseSchema.infer

export const DistrictStatusSchema = type({
  'error?': 'string',
  'id?': 'string',
  'instant_login?': 'boolean',
  'last_sync?': 'string | null',
  'launch_date?': 'string',
  'pause_end?': 'string | null',
  'pause_start?': 'string | null',
  'sis_type?': 'string',
  'state?': "'running' | 'pending' | 'error' | 'paused'",
})

export type DistrictStatusSchema = typeof DistrictStatusSchema.infer

export const DistrictStatusResponseSchema = type({ 'data?': DistrictStatusSchema })

export type DistrictStatusResponseSchema = typeof DistrictStatusResponseSchema.infer

export const DistrictStatusResponsesSchema = type({
  'data?': type(DistrictStatusResponseSchema).array(),
})

export type DistrictStatusResponsesSchema = typeof DistrictStatusResponsesSchema.infer

export const DistrictsResponseSchema = type({ 'data?': type(DistrictResponseSchema).array() })

export type DistrictsResponseSchema = typeof DistrictsResponseSchema.infer

export const GradeLevelsResponseSchema = type({ 'data?': 'string[]' })

export type GradeLevelsResponseSchema = typeof GradeLevelsResponseSchema.infer

export const InternalErrorSchema = type({ 'message?': 'string' })

export type InternalErrorSchema = typeof InternalErrorSchema.infer

export const LocationSchema = type({
  'address?': 'string | null',
  'city?': 'string | null',
  'lat?': 'string | null',
  'lon?': 'string | null',
  'state?': 'string | null',
  'zip?': 'string | null',
})

export type LocationSchema = typeof LocationSchema.infer

export const NotFoundSchema = type({ 'message?': 'string' })

export type NotFoundSchema = typeof NotFoundSchema.infer

export const PrincipalSchema = type({ 'email?': 'string | null', 'name?': 'string | null' })

export type PrincipalSchema = typeof PrincipalSchema.infer

export const SchoolSchema = type({
  'created?': 'string',
  'district?': 'string',
  'high_grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'id?': 'string',
  'last_modified?': 'string',
  'location?': LocationSchema,
  'low_grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'mdr_number?': 'string | null',
  'name?': 'string',
  'nces_id?': 'string | null',
  'phone?': 'string | null',
  'principal?': PrincipalSchema,
  'school_number?': 'string',
  'sis_id?': 'string',
  'state_id?': 'string | null',
})

export type SchoolSchema = typeof SchoolSchema.infer

export const SchoolAdminSchema = type({
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'email?': 'string',
  'id?': 'string',
  'name?': NameSchema,
  'schools?': 'string[]',
  'staff_id?': 'string',
  'title?': 'string | null',
})

export type SchoolAdminSchema = typeof SchoolAdminSchema.infer

export const SchoolAdminResponseSchema = type({ 'data?': SchoolAdminSchema })

export type SchoolAdminResponseSchema = typeof SchoolAdminResponseSchema.infer

export const SchoolAdminsResponseSchema = type({ 'data?': type(SchoolAdminResponseSchema).array() })

export type SchoolAdminsResponseSchema = typeof SchoolAdminsResponseSchema.infer

export const SchoolResponseSchema = type({ 'data?': SchoolSchema })

export type SchoolResponseSchema = typeof SchoolResponseSchema.infer

export const SchoolsResponseSchema = type({ 'data?': type(SchoolResponseSchema).array() })

export type SchoolsResponseSchema = typeof SchoolsResponseSchema.infer

export const TermSchema = type({
  'end_date?': 'string | null',
  'name?': 'string | null',
  'start_date?': 'string | null',
})

export type TermSchema = typeof TermSchema.infer

export const SectionSchema = type({
  'course_description?': 'string | null',
  'course_name?': 'string | null',
  'course_number?': 'string | null',
  'created?': 'string',
  'district?': 'string',
  'grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'id?': 'string',
  'last_modified?': 'string',
  'name?': 'string',
  'period?': 'string | null',
  'school?': 'string',
  'section_number?': 'string | null',
  'sis_id?': 'string',
  'students?': 'string[]',
  'subject?':
    "'english/language arts' | 'math' | 'science' | 'social studies' | 'language' | 'homeroom/advisory' | 'interventions/online learning' | 'technology and engineering' | 'PE and health' | 'arts and music' | 'other'",
  'teacher?': 'string | null',
  'teachers?': 'string[]',
  'term?': TermSchema,
})

export type SectionSchema = typeof SectionSchema.infer

export const SectionResponseSchema = type({ 'data?': SectionSchema })

export type SectionResponseSchema = typeof SectionResponseSchema.infer

export const SectionsResponseSchema = type({ 'data?': type(SectionResponseSchema).array() })

export type SectionsResponseSchema = typeof SectionsResponseSchema.infer

export const StudentSchema = type({
  'created?': 'string',
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'dob?': type(type('string').and(/(?:[0-9]{1,2})\/([0-9]{1,2})\/([0-9]{4})/)).or('null'),
  'ell_status?': "'Y' | 'N' | '' | null",
  'email?': 'string | null',
  'gender?': "'M' | 'F' | '' | null",
  'grade?': type(
    "'1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | 'PreKindergarten' | 'Kindergarten' | 'PostGraduate' | 'Other'",
  ).or('null'),
  'graduation_year?': 'string | null',
  'hispanic_ethnicity?': "'Y' | 'N' | '' | null",
  'id?': 'string',
  'last_modified?': 'string',
  'location?': LocationSchema,
  'name?': NameSchema,
  'race?':
    "'Caucasian' | 'Asian' | 'Black or African American' | 'American Indian' | 'Hawaiian or Other Pacific Islander' | 'Two or More Races' | 'Unknown' | '' | null",
  'school?': 'string',
  'schools?': 'string[]',
  'sis_id?': 'string',
  'state_id?': 'string | null',
  'student_number?': 'string | null',
})

export type StudentSchema = typeof StudentSchema.infer

export const StudentContactSchema = type({
  'district?': 'string',
  'email?': 'string | null',
  'id?': 'string',
  'name?': 'string',
  'phone?': 'string | null',
  'phone_type?': 'string | null',
  'relationship?': 'string | null',
  'sis_id?': 'string | null',
  'student?': 'string',
  'type?': 'string',
})

export type StudentContactSchema = typeof StudentContactSchema.infer

export const StudentContactResponseSchema = type({ 'data?': StudentContactSchema })

export type StudentContactResponseSchema = typeof StudentContactResponseSchema.infer

export const StudentContactsForStudentResponseSchema = type({
  'data?': type(StudentContactSchema).array(),
})

export type StudentContactsForStudentResponseSchema =
  typeof StudentContactsForStudentResponseSchema.infer

export const StudentContactsResponseSchema = type({
  'data?': type(StudentContactResponseSchema).array(),
})

export type StudentContactsResponseSchema = typeof StudentContactsResponseSchema.infer

export const StudentResponseSchema = type({ 'data?': StudentSchema })

export type StudentResponseSchema = typeof StudentResponseSchema.infer

export const StudentsResponseSchema = type({ 'data?': type(StudentResponseSchema).array() })

export type StudentsResponseSchema = typeof StudentsResponseSchema.infer

export const TeacherSchema = type({
  'created?': 'string',
  'credentials?': CredentialsSchema,
  'district?': 'string',
  'email?': 'string | null',
  'id?': 'string',
  'last_modified?': 'string',
  'name?': NameSchema,
  'school?': 'string',
  'schools?': 'string[]',
  'sis_id?': 'string',
  'state_id?': 'string | null',
  'teacher_number?': 'string | null',
  'title?': 'string | null',
})

export type TeacherSchema = typeof TeacherSchema.infer

export const TeacherResponseSchema = type({ 'data?': TeacherSchema })

export type TeacherResponseSchema = typeof TeacherResponseSchema.infer

export const TeachersResponseSchema = type({ 'data?': type(TeacherResponseSchema).array() })

export type TeachersResponseSchema = typeof TeachersResponseSchema.infer
