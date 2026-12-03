import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
  .input(type({ buckslip_id: BuckslipIdSchema }))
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
  .input(type({ buckslip_id: BuckslipIdSchema }))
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
    type({
      buckslip_id: BuckslipIdSchema,
      'description?': BuckslipDescriptionSchema,
      'auto_reorder?': type('boolean').describe('Allows for auto reordering'),
      'reorder_quantity?': type('number >= 5000 & number <= 10000000').describe(
        'The quantity of items to be reordered (only required when auto_reorder is true).',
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
    type({
      buckslip_id: BuckslipIdSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      buckslip_id: BuckslipIdSchema,
      quantity: type('number.integer >= 5000 & number.integer <= 10000000').describe(
        'The quantity of buckslips in the order (minimum 5,000).',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
