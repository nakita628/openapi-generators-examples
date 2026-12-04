import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(500),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      order: v.optional(v.pipe(v.picklist(['ASC', 'DESC']), v.metadata({ examples: ['ASC'] }))),
    }),
  )
  .output(v.array(EventRuleSchema))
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
    v.object({
      confidential_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
    v.object({
      name: v.string(),
      confidential_data: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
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
  .input(v.object({ name: v.string() }))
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
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
