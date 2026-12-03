import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DistrictResponseSchema,
  StudentContactResponseSchema,
  StudentContactsResponseSchema,
  StudentResponseSchema,
} from '../components'

export const getContacts = os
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
  .output(StudentContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsId = os
  .route({
    method: 'GET',
    path: '/contacts/{id}',
    tags: ['Contacts'],
    description: 'Returns a specific student contact',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(StudentContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdDistrict = os
  .route({
    method: 'GET',
    path: '/contacts/{id}/district',
    tags: ['Contacts'],
    description: 'Returns the district for a student contact',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(DistrictResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactsIdStudent = os
  .route({
    method: 'GET',
    path: '/contacts/{id}/student',
    tags: ['Contacts'],
    description: 'Returns the student for a student contact',
    successDescription: 'OK Response',
  })
  .input(type({ id: type('string') }))
  .output(StudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
