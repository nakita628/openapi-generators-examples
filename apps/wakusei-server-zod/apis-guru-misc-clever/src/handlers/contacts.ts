import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      starting_after: z.string().exactOptional(),
      ending_before: z.string().exactOptional(),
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ id: z.string() }))
  .output(StudentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
