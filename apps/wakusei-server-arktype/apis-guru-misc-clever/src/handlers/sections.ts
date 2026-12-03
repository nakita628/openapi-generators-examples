import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SectionResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeacherResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getSections = os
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
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsId = os
  .route({
    method: 'GET',
    path: '/sections/{id}',
    tags: ['Sections'],
    description: 'Returns a specific section',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(SectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdDistrict = os
  .route({
    method: 'GET',
    path: '/sections/{id}/district',
    tags: ['Sections'],
    description: 'Returns the district for a section',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdSchool = os
  .route({
    method: 'GET',
    path: '/sections/{id}/school',
    tags: ['Sections'],
    description: 'Returns the school for a section',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdStudents = os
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
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdTeacher = os
  .route({
    method: 'GET',
    path: '/sections/{id}/teacher',
    tags: ['Sections'],
    description: 'Returns the primary teacher for a section',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(TeacherResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSectionsIdTeachers = os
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
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
