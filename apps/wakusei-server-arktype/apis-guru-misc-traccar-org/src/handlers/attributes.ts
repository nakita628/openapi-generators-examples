import { os } from '@orpc/server'
import { type } from 'arktype'
import { AttributeSchema } from '../components'

export const getAttributesComputed = os
  .route({
    method: 'GET',
    path: '/attributes/computed',
    tags: ['Attributes'],
    summary: 'Fetch a list of Attributes',
    description: 'Without params, it returns a list of Attributes the user has access to',
  })
  .input(
    type({
      'all?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'userId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'deviceId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'groupId?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'refresh?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type(AttributeSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAttributesComputed = os
  .route({
    method: 'POST',
    path: '/attributes/computed',
    tags: ['Attributes'],
    summary: 'Create an Attribute',
  })
  .input(AttributeSchema)
  .output(AttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putAttributesComputedId = os
  .route({
    method: 'PUT',
    path: '/attributes/computed/{id}',
    tags: ['Attributes'],
    summary: 'Update an Attribute',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'attribute?': type('string'),
      'description?': type('string'),
      'expression?': type('string'),
      'type?': type('string').describe('String|Number|Boolean'),
    }),
  )
  .output(AttributeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteAttributesComputedId = os
  .route({
    method: 'DELETE',
    path: '/attributes/computed/{id}',
    tags: ['Attributes'],
    summary: 'Delete an Attribute',
    successStatus: 204,
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
