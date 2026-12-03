import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
      'before?': type('string'),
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
  .input(type({ id: type('string') }))
  .output(GetContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteContactPropertiesId = os
  .route({
    method: 'DELETE',
    path: '/contact-properties/{id}',
    tags: ['Contact Properties'],
    summary: 'Remove an existing contact property',
  })
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'fallback_value?': type('string | number').describe(
        'The default value to use when the property is not set for a contact. Must match the type of the property.',
      ),
    }),
  )
  .output(UpdateContactPropertyResponseSuccessSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
