import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(BaseEventActionSchema))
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
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      name: v.optional(v.pipe(v.string(), v.description('unique name'))),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      type: v.optional(EventActionTypesSchema),
      options: v.optional(BaseEventActionOptionsSchema),
      rules: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of event rules names associated with this action'),
        ),
      ),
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
    v.object({
      name: v.string(),
      id: v.optional(
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
        ),
      ),
      description: v.optional(v.pipe(v.string(), v.description('optional description'))),
      type: v.optional(EventActionTypesSchema),
      options: v.optional(BaseEventActionOptionsSchema),
      rules: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('list of event rules names associated with this action'),
        ),
      ),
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
  .input(v.object({ name: v.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
