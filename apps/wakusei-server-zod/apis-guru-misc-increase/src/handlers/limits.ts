import { os } from '@orpc/server'
import * as z from 'zod'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

export const getLimits = os
  .route({
    method: 'GET',
    path: '/limits',
    summary: 'List Limits',
    successDescription: 'Limit List',
  })
  .input(
    z.object({
      cursor: z
        .string()
        .meta({ description: 'Return the page of entries after this one.' })
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .meta({
          description:
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
        })
        .exactOptional(),
      model_id: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The model to retrieve limits for.' })
        .exactOptional(),
      status: z
        .string()
        .min(1)
        .max(200)
        .meta({ description: 'The status to retrieve limits for.' })
        .exactOptional(),
    }),
  )
  .output(LimitListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLimits = os
  .route({
    method: 'POST',
    path: '/limits',
    summary: 'Create a Limit',
    successDescription: 'Limit',
  })
  .input(CreateALimitParametersSchema)
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLimitsLimitId = os
  .route({
    method: 'GET',
    path: '/limits/{limit_id}',
    summary: 'Retrieve a Limit',
    successDescription: 'Limit',
  })
  .input(
    z.object({
      limit_id: z.string().meta({ description: 'The identifier of the Limit to retrieve.' }),
    }),
  )
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchLimitsLimitId = os
  .route({
    method: 'PATCH',
    path: '/limits/{limit_id}',
    summary: 'Update a Limit',
    successDescription: 'Limit',
  })
  .input(
    z.object({
      limit_id: z.string().meta({ description: 'The limit to update.' }),
      status: z
        .enum(['inactive', 'active'])
        .meta({ description: 'The status to update the limit with.' }),
    }),
  )
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
