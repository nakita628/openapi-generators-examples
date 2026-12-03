import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AddOnBaseInputSchema,
  AddOnCreateInputSchema,
  AddOnSchema,
  AddOnsPaginatedSchema,
} from '../components'

export const getAddOns = os
  .route({
    method: 'GET',
    path: '/add_ons',
    tags: ['add_ons'],
    summary: 'List all add-ons',
    description: 'This endpoint is used to list all existing add-ons.',
    successDescription: 'Add-ons',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [20] })
        .exactOptional(),
    }),
  )
  .output(AddOnsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAddOns = os
  .route({
    method: 'POST',
    path: '/add_ons',
    tags: ['add_ons'],
    summary: 'Create an add-on',
    description:
      'This endpoint is used to create an add-on that can be then attached to a one-off invoice.',
    successDescription: 'Add-on created',
  })
  .input(AddOnCreateInputSchema)
  .output(AddOnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getAddOnsCode = os
  .route({
    method: 'GET',
    path: '/add_ons/{code}',
    tags: ['add_ons'],
    summary: 'Retrieve an add-on',
    description: 'This endpoint is used to retrieve a specific add-on.',
    successDescription: 'Add-on',
  })
  .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
  .output(AddOnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAddOnsCode = os
  .route({
    method: 'PUT',
    path: '/add_ons/{code}',
    tags: ['add_ons'],
    summary: 'Update an add-on',
    description: 'This endpoint is used to update an existing add-on.',
    successDescription: 'Add-on updated',
  })
  .input(
    z.object({ code: z.string().meta({ examples: ['setup_fee'] }), add_on: AddOnBaseInputSchema }),
  )
  .output(AddOnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAddOnsCode = os
  .route({
    method: 'DELETE',
    path: '/add_ons/{code}',
    tags: ['add_ons'],
    summary: 'Delete an add-on',
    description:
      'This endpoint is used to delete an existing add-on. The fixed charges that use this add-on are deleted too.',
    successDescription: 'Add-on deleted',
  })
  .input(z.object({ code: z.string().meta({ examples: ['setup_fee'] }) }))
  .output(AddOnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
