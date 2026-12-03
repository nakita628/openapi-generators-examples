import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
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
  .input(v.object({ id: v.string() }))
  .output(GetContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactPropertiesId = os
  .route({
    method: 'DELETE',
    path: '/contact-properties/{id}',
    tags: ['Contact Properties'],
    summary: 'Remove an existing contact property',
  })
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      fallback_value: v.optional(
        v.pipe(
          v.union([v.string(), v.number()]),
          v.description(
            'The default value to use when the property is not set for a contact. Must match the type of the property.',
          ),
        ),
      ),
    }),
  )
  .output(UpdateContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
