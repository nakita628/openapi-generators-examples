import { os } from '@orpc/server'
import * as z from 'zod'
import {
  BuckslipDeletionSchema,
  BuckslipDescriptionSchema,
  BuckslipEditableSchema,
  BuckslipIdSchema,
} from '../components'

export const getBuckslips = os
  .route({
    method: 'GET',
    path: '/buckslips',
    tags: ['Buckslips'],
    summary: 'List',
    description:
      'Returns a list of your buckslips. The buckslips are returned sorted by creation date, with the most recently created buckslips appearing first.',
    successDescription: 'Returns a list of buckslip objects',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      'before/after': z
        .intersection(
          z.object({
            before: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
              })
              .exactOptional(),
            after: z
              .string()
              .meta({
                description:
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
              })
              .exactOptional(),
          }),
          z.union([z.any(), z.any()]),
        )
        .exactOptional(),
      include: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuckslips = os
  .route({
    method: 'POST',
    path: '/buckslips',
    tags: ['Buckslips'],
    summary: 'Create',
    description: 'Creates a new buckslip given information',
    successDescription: 'Buckslip created successfully',
  })
  .input(BuckslipEditableSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuckslipsBuckslipId = os
  .route({
    method: 'GET',
    path: '/buckslips/{buckslip_id}',
    tags: ['Buckslips'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing buckslip. You need only supply the unique customer identifier that was returned upon buckslip creation.',
    successDescription: 'Returns a buckslip object',
  })
  .input(z.object({ buckslip_id: BuckslipIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBuckslipsBuckslipId = os
  .route({
    method: 'DELETE',
    path: '/buckslips/{buckslip_id}',
    tags: ['Buckslips'],
    summary: 'Delete',
    description:
      'Delete an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
    successDescription: 'Deleted the buckslip',
  })
  .input(z.object({ buckslip_id: BuckslipIdSchema }))
  .output(BuckslipDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBuckslipsBuckslipId = os
  .route({
    method: 'PATCH',
    path: '/buckslips/{buckslip_id}',
    tags: ['Buckslips'],
    summary: 'Update',
    description:
      'Update the details of an existing buckslip. You need only supply the unique identifier that was returned upon buckslip creation.',
    successDescription: 'Returns a buckslip object',
  })
  .input(
    z.object({
      buckslip_id: BuckslipIdSchema,
      description: BuckslipDescriptionSchema.exactOptional(),
      auto_reorder: z.boolean().meta({ description: 'Allows for auto reordering' }).exactOptional(),
      reorder_quantity: z
        .number()
        .min(5000)
        .max(10000000)
        .meta({
          description:
            'The quantity of items to be reordered (only required when auto_reorder is true).',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBuckslipsBuckslipIdOrders = os
  .route({
    method: 'GET',
    path: '/buckslips/{buckslip_id}/orders',
    tags: ['Buckslip Orders'],
    summary: 'Retrieve',
    description: 'Retrieves the buckslip orders associated with the given buckslip id.',
    successDescription: 'Returns the buckslip orders associated with the given buckslip id',
  })
  .input(
    z.object({
      buckslip_id: BuckslipIdSchema,
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [10] })
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBuckslipsBuckslipIdOrders = os
  .route({
    method: 'POST',
    path: '/buckslips/{buckslip_id}/orders',
    tags: ['Buckslip Orders'],
    summary: 'Create',
    description: 'Creates a new buckslip order given information',
    successDescription: 'Buckslip order created successfully',
  })
  .input(
    z.object({
      buckslip_id: BuckslipIdSchema,
      quantity: z
        .int()
        .min(5000)
        .max(10000000)
        .meta({ description: 'The quantity of buckslips in the order (minimum 5,000).' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
