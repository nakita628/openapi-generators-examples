import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionsResponseSchema,
  StudentContactsForStudentResponseSchema,
  StudentResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getStudents = os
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
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsId = os
  .route({
    method: 'GET',
    path: '/students/{id}',
    tags: ['Students'],
    description: 'Returns a specific student',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(StudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdContacts = os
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
  .output(StudentContactsForStudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdDistrict = os
  .route({
    method: 'GET',
    path: '/students/{id}/district',
    tags: ['Students'],
    description: 'Returns the district for a student',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdSchool = os
  .route({
    method: 'GET',
    path: '/students/{id}/school',
    tags: ['Students'],
    description: 'Returns the primary school for a student',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdSections = os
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
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getStudentsIdTeachers = os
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
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
