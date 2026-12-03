import { os } from '@orpc/server'
import * as v from 'valibot'
import { BillingGroupSchema, NewBillingGroupSchema, PaginationMetaSchema } from '../components'

export const getBillingGroups = os
  .route({
    method: 'GET',
    path: '/billing_groups',
    tags: ['Billing Groups'],
    summary: 'List all billing groups',
    successDescription: 'A paginated array of billing groups',
  })
  .input(
    v.object({
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: v.array(BillingGroupSchema), meta: PaginationMetaSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBillingGroups = os
  .route({
    method: 'POST',
    path: '/billing_groups',
    tags: ['Billing Groups'],
    summary: 'Create a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(NewBillingGroupSchema)
  .output(v.partial(v.object({ data: BillingGroupSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupsId = os
  .route({
    method: 'GET',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Retrieve a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: BillingGroupSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingGroupsId = os
  .route({
    method: 'DELETE',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Delete a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ data: BillingGroupSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchBillingGroupsId = os
  .route({
    method: 'PATCH',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Update a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('A name for the billing group'))),
    }),
  )
  .output(v.partial(v.object({ data: BillingGroupSchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
