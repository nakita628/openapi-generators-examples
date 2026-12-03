import { os } from '@orpc/server'
import { type } from 'arktype'
import { BounceSchema } from '../components'

export const getBounces = os
  .route({
    method: 'GET',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce records.',
    successDescription: 'list of bounce records',
  })
  .input(
    type({
      'campaign_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .describe('Number of items to return per page'),
          type("'all'").describe('Return all results without pagination'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'source?': type('string'),
      'order_by?': type("'email' | 'campaign_name' | 'source' | 'created_at'"),
      'order?': type("'asc' | 'desc'"),
    }),
  )
  .output(
    type({
      'data?': type({
        'results?': type(BounceSchema).array(),
        'query?': 'string',
        'total?': 'number.integer',
        'per_page?': 'number.integer',
        'page?': 'number.integer',
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBounces = os
  .route({
    method: 'DELETE',
    path: '/bounces',
    tags: ['Bounces'],
    description: 'handles deletion of bounce records.',
  })
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'id?': type('string'),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBouncesId = os
  .route({
    method: 'GET',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles retrieval of bounce record by id',
    successDescription: 'bounce object',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': BounceSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBouncesId = os
  .route({
    method: 'DELETE',
    path: '/bounces/{id}',
    tags: ['Bounces'],
    description: 'handles bounce deletion, either a single one (ID in the URI), or a list.',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type({ 'data?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
