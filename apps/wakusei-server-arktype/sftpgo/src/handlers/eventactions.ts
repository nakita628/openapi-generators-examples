import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ApiResponseSchema,
  BaseEventActionOptionsSchema,
  BaseEventActionSchema,
  EventActionTypesSchema,
} from '../components'

export const getEventactions = os
  .route({
    method: 'GET',
    path: '/eventactions',
    tags: ['event manager'],
    summary: 'Get event actions',
    description: 'Returns an array with one or more event actions',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 500'),
      'order?': type("'ASC' | 'DESC'"),
    }),
  )
  .output(type(BaseEventActionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventactions = os
  .route({
    method: 'POST',
    path: '/eventactions',
    tags: ['event manager'],
    summary: 'Add event action',
    description: 'Adds a new event actions',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'name?': type('string').describe('unique name'),
      'description?': type('string').describe('optional description'),
      'type?': EventActionTypesSchema,
      'options?': BaseEventActionOptionsSchema,
      'rules?': type('string[]').describe('list of event rules names associated with this action'),
    }),
  )
  .output(BaseEventActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventactionsName = os
  .route({
    method: 'GET',
    path: '/eventactions/{name}',
    tags: ['event manager'],
    summary: 'Find event actions by name',
    description: 'Returns the event action with the given name if it exists.',
    successDescription: 'successful operation',
  })
  .input(
    type({
      name: type('string'),
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(BaseEventActionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventactionsName = os
  .route({
    method: 'PUT',
    path: '/eventactions/{name}',
    tags: ['event manager'],
    summary: 'Update event action',
    description: 'Updates an existing event action',
    successDescription: 'successful operation',
  })
  .input(
    type({
      name: type('string'),
      'id?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1',
      ),
      'description?': type('string').describe('optional description'),
      'type?': EventActionTypesSchema,
      'options?': BaseEventActionOptionsSchema,
      'rules?': type('string[]').describe('list of event rules names associated with this action'),
    }),
  )
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventactionsName = os
  .route({
    method: 'DELETE',
    path: '/eventactions/{name}',
    tags: ['event manager'],
    summary: 'Delete event action',
    description: 'Deletes an existing event action',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
