import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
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
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      account_number: v.optional(v.string()),
      address: AddressSchema,
      emails: v.optional(v.array(v.string())),
      general_ledger_number: v.optional(v.string()),
      iban: v.optional(v.string()),
      name: v.string(),
      phone: v.optional(v.string()),
      swift: v.optional(v.string()),
      taxcode: v.optional(v.string()),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
