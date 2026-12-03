import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(BillingGroupSchema).exactOptional(),
      meta: PaginationMetaSchema.exactOptional(),
    }),
  )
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
  .output(z.object({ data: BillingGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupsId = os
  .route({
    method: 'GET',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Retrieve a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: BillingGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingGroupsId = os
  .route({
    method: 'DELETE',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Delete a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(z.object({ id: z.uuid() }))
  .output(z.object({ data: BillingGroupSchema.exactOptional() }))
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
    z.object({
      id: z.uuid(),
      name: z.string().meta({ description: 'A name for the billing group' }).exactOptional(),
    }),
  )
  .output(z.object({ data: BillingGroupSchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
