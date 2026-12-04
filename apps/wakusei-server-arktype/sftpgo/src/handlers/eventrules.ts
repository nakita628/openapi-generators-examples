import { os } from '@orpc/server'
import { type } from 'arktype'
import { ApiResponseSchema, EventRuleSchema } from '../components'

export const getEventrules = os
  .route({
    method: 'GET',
    path: '/eventrules',
    tags: ['event manager'],
    summary: 'Get event rules',
    description: 'Returns an array with one or more event rules',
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
  .output(type(EventRuleSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventrules = os
  .route({
    method: 'POST',
    path: '/eventrules',
    tags: ['event manager'],
    summary: 'Add event rule',
    description: 'Adds a new event rule',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      'confidential_data?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(EventRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventrulesName = os
  .route({
    method: 'GET',
    path: '/eventrules/{name}',
    tags: ['event manager'],
    summary: 'Find event rules by name',
    description: 'Returns the event rule with the given name if it exists.',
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
  .output(EventRuleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventrulesName = os
  .route({
    method: 'PUT',
    path: '/eventrules/{name}',
    tags: ['event manager'],
    summary: 'Update event rule',
    description: 'Updates an existing event rule',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventrulesName = os
  .route({
    method: 'DELETE',
    path: '/eventrules/{name}',
    tags: ['event manager'],
    summary: 'Delete event rule',
    description: 'Deletes an existing event rule',
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventrulesRunName = os
  .route({
    method: 'POST',
    path: '/eventrules/run/{name}',
    tags: ['event manager'],
    summary: 'Run an on-demand event rule',
    description:
      "The rule's actions will run in background. SFTPGo will not monitor any concurrency and such. If you want to be notified at the end of the execution please add an appropriate action",
    successStatus: 202,
    successDescription: 'successful operation',
  })
  .input(type({ name: type('string') }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
