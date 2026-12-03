import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  SchoolAdminResponseSchema,
  SchoolAdminsResponseSchema,
  SchoolsResponseSchema,
} from '../components'

export const getSchoolAdmins = os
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
  .output(SchoolAdminsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolAdminsId = os
  .route({
    method: 'GET',
    path: '/school_admins/{id}',
    tags: ['School Admins'],
    description: 'Returns a specific school admin',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string'), 'include?': type('string') }))
  .output(SchoolAdminResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSchoolAdminsIdSchools = os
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
  .output(SchoolsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
