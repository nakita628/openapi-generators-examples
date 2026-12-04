import { os } from '@orpc/server'
import * as z from 'zod'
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
  .output(z.array(BaseEventActionSchema))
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
    z.object({
      confidential_data: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      id: z.int32().min(1).exactOptional(),
      name: z.string().meta({ description: 'unique name' }).exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      type: EventActionTypesSchema.exactOptional(),
      options: BaseEventActionOptionsSchema.exactOptional(),
      rules: z
        .array(z.string())
        .meta({ description: 'list of event rules names associated with this action' })
        .exactOptional(),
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
    z.object({
      name: z.string(),
      id: z.int32().min(1).exactOptional(),
      description: z.string().meta({ description: 'optional description' }).exactOptional(),
      type: EventActionTypesSchema.exactOptional(),
      options: BaseEventActionOptionsSchema.exactOptional(),
      rules: z
        .array(z.string())
        .meta({ description: 'list of event rules names associated with this action' })
        .exactOptional(),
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
  .input(z.object({ name: z.string() }))
  .output(ApiResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
