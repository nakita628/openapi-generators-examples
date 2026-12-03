import { os } from '@orpc/server'
import * as v from 'valibot'
import { CreateALimitParametersSchema, LimitListSchema, LimitSchema } from '../components'

export const getLimits = os
  .route({
    method: 'GET',
    path: '/limits',
    summary: 'List Limits',
    successDescription: 'Limit List',
  })
  .input(
    v.object({
      cursor: v.optional(
        v.pipe(v.string(), v.description('Return the page of entries after this one.')),
      ),
      limit: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          v.description(
            'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
          ),
        ),
      ),
      model_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The model to retrieve limits for.'),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
          v.description('The status to retrieve limits for.'),
        ),
      ),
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
    v.object({
      limit_id: v.pipe(v.string(), v.description('The identifier of the Limit to retrieve.')),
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
    v.object({
      limit_id: v.pipe(v.string(), v.description('The limit to update.')),
      status: v.pipe(
        v.picklist(['inactive', 'active']),
        v.description('The status to update the limit with.'),
      ),
    }),
  )
  .output(LimitSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
