import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  DistrictAdminResponseSchema,
  DistrictAdminsResponseSchema,
  DistrictResponseSchema,
  DistrictStatusResponsesSchema,
  DistrictsResponseSchema,
  GradeLevelsResponseSchema,
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentContactResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from './components'

export const contract = {
  getContacts: oc
    .route({
      method: 'GET',
      path: '/contacts',
      tags: ['Contacts'],
      description: 'Returns a list of student contacts',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(StudentContactsResponseSchema),
  getContactsId: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}',
      tags: ['Contacts'],
      description: 'Returns a specific student contact',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(StudentContactResponseSchema),
  getContactsIdDistrict: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}/district',
      tags: ['Contacts'],
      description: 'Returns the district for a student contact',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictResponseSchema),
  getContactsIdStudent: oc
    .route({
      method: 'GET',
      path: '/contacts/{id}/student',
      tags: ['Contacts'],
      description: 'Returns the student for a student contact',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(StudentResponseSchema),
  getDistrictAdmins: oc
    .route({
      method: 'GET',
      path: '/district_admins',
      tags: ['District Admins'],
      description: 'Returns a list of district admins',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'show_links?': type('string'),
      }),
    )
    .output(DistrictAdminsResponseSchema),
  getDistrictAdminsId: oc
    .route({
      method: 'GET',
      path: '/district_admins/{id}',
      tags: ['District Admins'],
      description: 'Returns a specific district admin',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictAdminResponseSchema),
  getDistricts: oc
    .route({
      method: 'GET',
      path: '/districts',
      tags: ['Districts'],
      description:
        'Returns a list of districts. In practice this will only return the one district associated with the bearer token',
      successDescription: 'OK Response',
    })
    .output(DistrictsResponseSchema),
  getDistrictsId: oc
    .route({
      method: 'GET',
      path: '/districts/{id}',
      tags: ['Districts'],
      description: 'Returns a specific district',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string'), 'include?': type('string') }))
    .output(DistrictResponseSchema),
  getDistrictsIdAdmins: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/admins',
      tags: ['Districts'],
      description: 'Returns the admins for a district',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictAdminsResponseSchema),
  getDistrictsIdSchools: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/schools',
      tags: ['Districts'],
      description: 'Returns the schools for a district',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SchoolsResponseSchema),
  getDistrictsIdSections: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/sections',
      tags: ['Districts'],
      description: 'Returns the sections for a district',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SectionsResponseSchema),
  getDistrictsIdStatus: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/status',
      tags: ['Districts'],
      description: 'Returns the status of the district',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictStatusResponsesSchema),
  getDistrictsIdStudents: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/students',
      tags: ['Districts'],
      description: 'Returns the students for a district',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(StudentsResponseSchema),
  getDistrictsIdTeachers: oc
    .route({
      method: 'GET',
      path: '/districts/{id}/teachers',
      tags: ['Districts'],
      description: 'Returns the teachers for a district',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(TeachersResponseSchema),
  getSchoolAdmins: oc
    .route({
      method: 'GET',
      path: '/school_admins',
      tags: ['School Admins'],
      description: 'Returns a list of school admins',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SchoolAdminsResponseSchema),
  getSchoolAdminsId: oc
    .route({
      method: 'GET',
      path: '/school_admins/{id}',
      tags: ['School Admins'],
      description: 'Returns a specific school admin',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string'), 'include?': type('string') }))
    .output(SchoolAdminResponseSchema),
  getSchoolAdminsIdSchools: oc
    .route({
      method: 'GET',
      path: '/school_admins/{id}/schools',
      tags: ['School Admins'],
      description: 'Returns the schools for a school admin',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(SchoolsResponseSchema),
  getSchools: oc
    .route({
      method: 'GET',
      path: '/schools',
      tags: ['Schools'],
      description: 'Returns a list of schools',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SchoolsResponseSchema),
  getSchoolsId: oc
    .route({
      method: 'GET',
      path: '/schools/{id}',
      tags: ['Schools'],
      description: 'Returns a specific school',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(SchoolResponseSchema),
  getSchoolsIdDistrict: oc
    .route({
      method: 'GET',
      path: '/schools/{id}/district',
      tags: ['Schools'],
      description: 'Returns the district for a school',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictResponseSchema),
  getSchoolsIdSections: oc
    .route({
      method: 'GET',
      path: '/schools/{id}/sections',
      tags: ['Schools'],
      description: 'Returns the sections for a school',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SectionsResponseSchema),
  getSchoolsIdStudents: oc
    .route({
      method: 'GET',
      path: '/schools/{id}/students',
      tags: ['Schools'],
      description: 'Returns the students for a school',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(StudentsResponseSchema),
  getSchoolsIdTeachers: oc
    .route({
      method: 'GET',
      path: '/schools/{id}/teachers',
      tags: ['Schools'],
      description: 'Returns the teachers for a school',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(TeachersResponseSchema),
  getSections: oc
    .route({
      method: 'GET',
      path: '/sections',
      tags: ['Sections'],
      description: 'Returns a list of sections',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(SectionsResponseSchema),
  getSectionsId: oc
    .route({
      method: 'GET',
      path: '/sections/{id}',
      tags: ['Sections'],
      description: 'Returns a specific section',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(SectionResponseSchema),
  getSectionsIdDistrict: oc
    .route({
      method: 'GET',
      path: '/sections/{id}/district',
      tags: ['Sections'],
      description: 'Returns the district for a section',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictResponseSchema),
  getSectionsIdSchool: oc
    .route({
      method: 'GET',
      path: '/sections/{id}/school',
      tags: ['Sections'],
      description: 'Returns the school for a section',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(SchoolResponseSchema),
  getSectionsIdStudents: oc
    .route({
      method: 'GET',
      path: '/sections/{id}/students',
      tags: ['Sections'],
      description: 'Returns the students for a section',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(StudentsResponseSchema),
  getSectionsIdTeacher: oc
    .route({
      method: 'GET',
      path: '/sections/{id}/teacher',
      tags: ['Sections'],
      description: 'Returns the primary teacher for a section',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(TeacherResponseSchema),
  getSectionsIdTeachers: oc
    .route({
      method: 'GET',
      path: '/sections/{id}/teachers',
      tags: ['Sections'],
      description: 'Returns the teachers for a section',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(TeachersResponseSchema),
  getStudents: oc
    .route({
      method: 'GET',
      path: '/students',
      tags: ['Students'],
      description: 'Returns a list of students',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(StudentsResponseSchema),
  getStudentsId: oc
    .route({
      method: 'GET',
      path: '/students/{id}',
      tags: ['Students'],
      description: 'Returns a specific student',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string'), 'include?': type('string') }))
    .output(StudentResponseSchema),
  getStudentsIdContacts: oc
    .route({
      method: 'GET',
      path: '/students/{id}/contacts',
      tags: ['Students'],
      description: 'Returns the contacts for a student',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(StudentContactsForStudentResponseSchema),
  getStudentsIdDistrict: oc
    .route({
      method: 'GET',
      path: '/students/{id}/district',
      tags: ['Students'],
      description: 'Returns the district for a student',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictResponseSchema),
  getStudentsIdSchool: oc
    .route({
      method: 'GET',
      path: '/students/{id}/school',
      tags: ['Students'],
      description: 'Returns the primary school for a student',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(SchoolResponseSchema),
  getStudentsIdSections: oc
    .route({
      method: 'GET',
      path: '/students/{id}/sections',
      tags: ['Students'],
      description: 'Returns the sections for a student',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(SectionsResponseSchema),
  getStudentsIdTeachers: oc
    .route({
      method: 'GET',
      path: '/students/{id}/teachers',
      tags: ['Students'],
      description: 'Returns the teachers for a student',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(TeachersResponseSchema),
  getTeachers: oc
    .route({
      method: 'GET',
      path: '/teachers',
      tags: ['Teachers'],
      description: 'Returns a list of teachers',
      successDescription: 'OK Response',
    })
    .input(
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
        'where?': type('string'),
      }),
    )
    .output(TeachersResponseSchema),
  getTeachersId: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}',
      tags: ['Teachers'],
      description: 'Returns a specific teacher',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string'), 'include?': type('string') }))
    .output(TeacherResponseSchema),
  getTeachersIdDistrict: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}/district',
      tags: ['Teachers'],
      description: 'Returns the district for a teacher',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(DistrictResponseSchema),
  getTeachersIdGradeLevels: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}/grade_levels',
      tags: ['Teachers'],
      description: 'Returns the grade levels for sections a teacher teaches',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(GradeLevelsResponseSchema),
  getTeachersIdSchool: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}/school',
      tags: ['Teachers'],
      description: 'Retrieves school info for a teacher.',
      successDescription: 'OK Response',
    })
    .input(type({ id: type('string') }))
    .output(SchoolResponseSchema),
  getTeachersIdSections: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}/sections',
      tags: ['Teachers'],
      description: 'Returns the sections for a teacher',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(SectionsResponseSchema),
  getTeachersIdStudents: oc
    .route({
      method: 'GET',
      path: '/teachers/{id}/students',
      tags: ['Teachers'],
      description: 'Returns the students for a teacher',
      successDescription: 'OK Response',
    })
    .input(
      type({
        id: type('string'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'starting_after?': type('string'),
        'ending_before?': type('string'),
      }),
    )
    .output(StudentsResponseSchema),
}
