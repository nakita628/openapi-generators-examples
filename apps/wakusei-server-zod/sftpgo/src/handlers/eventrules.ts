import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(500),
        )
        .default(100)
        .exactOptional(),
      order: z
        .enum(['ASC', 'DESC'])
        .meta({ examples: ['ASC'] })
        .exactOptional(),
    }),
  )
  .output(z.array(EventRuleSchema))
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
    z.object({
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    z.object({
      name: z.string(),
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .input(z.object({ name: z.string() }))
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
  .input(z.object({ name: z.string() }))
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
  .input(z.object({ name: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
