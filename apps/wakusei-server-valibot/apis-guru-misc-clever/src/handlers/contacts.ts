import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      starting_after: v.optional(v.string()),
      ending_before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
  .output(StudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
