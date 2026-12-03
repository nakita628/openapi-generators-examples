import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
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
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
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
  .input(v.object({ buckslip_id: BuckslipIdSchema }))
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
  .input(v.object({ buckslip_id: BuckslipIdSchema }))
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
    v.object({
      buckslip_id: BuckslipIdSchema,
      description: v.optional(BuckslipDescriptionSchema),
      auto_reorder: v.optional(v.pipe(v.boolean(), v.description('Allows for auto reordering'))),
      reorder_quantity: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(5000), v.maxValue(10000000)),
          v.description(
            'The quantity of items to be reordered (only required when auto_reorder is true).',
          ),
        ),
      ),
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
    v.object({
      buckslip_id: BuckslipIdSchema,
      limit: v.optional(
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
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      offset: v.optional(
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
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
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
    v.object({
      buckslip_id: BuckslipIdSchema,
      quantity: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(5000), v.maxValue(10000000)),
        v.description('The quantity of buckslips in the order (minimum 5,000).'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
