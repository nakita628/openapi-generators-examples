import { os } from '@orpc/server'
import { type } from 'arktype'
import { AddressSchema, PartnerListSchema, PartnerSchema, PartnerUpsertSchema } from '../components'

export const getPartners = os
  .route({
    method: 'GET',
    path: '/partners',
    tags: ['Partner'],
    summary: 'List all partners',
    description:
      'Returns a list of your partners. The partners are returned sorted by creation date, with the most recent partners appearing first.',
    successDescription: 'Success response',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    }),
  )
  .output(PartnerListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPartners = os
  .route({
    method: 'POST',
    path: '/partners',
    tags: ['Partner'],
    summary: 'Create a partner',
    description: 'Create a new partner. Returns a partner object if the create is succeded.',
    successStatus: 201,
    successDescription: 'Partner created successfully.',
  })
  .input(PartnerUpsertSchema)
  .output(PartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPartnersId = os
  .route({
    method: 'GET',
    path: '/partners/{id}',
    tags: ['Partner'],
    summary: 'Retrieve a partner',
    description: 'Retrieves the details of an existing partner.',
    successDescription: 'Success response',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(PartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putPartnersId = os
  .route({
    method: 'PUT',
    path: '/partners/{id}',
    tags: ['Partner'],
    summary: 'Update a partner',
    description: 'Update an existing partner. Returns a partner object if the update is succeded.',
    successDescription: 'Partner updated successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'account_number?': type('string'),
      address: AddressSchema,
      'emails?': type('string[]'),
      'general_ledger_number?': type('string'),
      'iban?': type('string'),
      name: type('string'),
      'phone?': type('string'),
      'swift?': type('string'),
      'taxcode?': type('string'),
    }),
  )
  .output(PartnerSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePartnersId = os
  .route({
    method: 'DELETE',
    path: '/partners/{id}',
    tags: ['Partner'],
    summary: 'Delete a partner',
    description: 'Delete an existing partner.',
    successStatus: 204,
    successDescription: 'Partner deleted successfully.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
