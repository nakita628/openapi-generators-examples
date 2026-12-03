import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      account_number: z.string().exactOptional(),
      address: AddressSchema,
      emails: z.array(z.string()).exactOptional(),
      general_ledger_number: z.string().exactOptional(),
      iban: z.string().exactOptional(),
      name: z.string(),
      phone: z.string().exactOptional(),
      swift: z.string().exactOptional(),
      taxcode: z.string().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
