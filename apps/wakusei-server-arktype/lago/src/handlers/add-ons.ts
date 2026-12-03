import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ code: type('string') }))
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
  .input(type({ code: type('string'), add_on: AddOnBaseInputSchema }))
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
  .input(type({ code: type('string') }))
  .output(AddOnSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
