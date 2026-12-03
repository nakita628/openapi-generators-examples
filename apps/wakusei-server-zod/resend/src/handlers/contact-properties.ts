import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateContactPropertyOptionsSchema,
  CreateContactPropertyResponseSuccessSchema,
  GetContactPropertyResponseSuccessSchema,
  ListContactPropertiesResponseSuccessSchema,
  RemoveContactPropertyResponseSuccessSchema,
  UpdateContactPropertyResponseSuccessSchema,
} from '../components'

export const getContactProperties = os
  .route({
    method: 'GET',
    path: '/contact-properties',
    tags: ['Contact Properties'],
    summary: 'Retrieve a list of contact properties',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
      before: z.string().exactOptional(),
    }),
  )
  .output(ListContactPropertiesResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactProperties = os
  .route({
    method: 'POST',
    path: '/contact-properties',
    tags: ['Contact Properties'],
    summary: 'Create a new contact property',
    successStatus: 201,
  })
  .input(CreateContactPropertyOptionsSchema)
  .output(CreateContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getContactPropertiesId = os
  .route({
    method: 'GET',
    path: '/contact-properties/{id}',
    tags: ['Contact Properties'],
    summary: 'Retrieve a single contact property',
  })
  .input(z.object({ id: z.string() }))
  .output(GetContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactPropertiesId = os
  .route({
    method: 'DELETE',
    path: '/contact-properties/{id}',
    tags: ['Contact Properties'],
    summary: 'Remove an existing contact property',
  })
  .input(z.object({ id: z.string() }))
  .output(RemoveContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchContactPropertiesId = os
  .route({
    method: 'PATCH',
    path: '/contact-properties/{id}',
    tags: ['Contact Properties'],
    summary: 'Update an existing contact property',
  })
  .input(
    z.object({
      id: z.string(),
      fallback_value: z
        .xor([z.string(), z.number()])
        .meta({
          description:
            'The default value to use when the property is not set for a contact. Must match the type of the property.',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
