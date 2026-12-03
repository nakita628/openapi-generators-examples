import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(type({ 'data?': type(BillingGroupSchema).array(), 'meta?': PaginationMetaSchema }))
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
  .output(type({ 'data?': BillingGroupSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBillingGroupsId = os
  .route({
    method: 'GET',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Retrieve a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': BillingGroupSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBillingGroupsId = os
  .route({
    method: 'DELETE',
    path: '/billing_groups/{id}',
    tags: ['Billing Groups'],
    summary: 'Delete a billing group',
    successDescription: 'Expected billing group response to a valid request',
  })
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': BillingGroupSchema }))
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
    type({
      id: type('string.uuid'),
      'name?': type('string').describe('A name for the billing group'),
    }),
  )
  .output(type({ 'data?': BillingGroupSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
