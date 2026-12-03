import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  SchoolResponseSchema,
  SchoolsResponseSchema,
  SectionsResponseSchema,
  StudentsResponseSchema,
  TeachersResponseSchema,
} from '../components'

export const getSchools = os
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsId = os
  .route({
    method: 'GET',
    path: '/schools/{id}',
    tags: ['Schools'],
    description: 'Returns a specific school',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(SchoolResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdDistrict = os
  .route({
    method: 'GET',
    path: '/schools/{id}/district',
    tags: ['Schools'],
    description: 'Returns the district for a school',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdSections = os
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
  .output(SectionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdStudents = os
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
  .output(StudentsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolsIdTeachers = os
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
  .output(TeachersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
