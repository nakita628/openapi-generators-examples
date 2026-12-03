import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  UsageAttributionTypeBaseInputSchema,
  UsageAttributionTypeCreateInputSchema,
  UsageAttributionTypeRoleEnumSchema,
  UsageAttributionTypeSchema,
  UsageAttributionTypesPaginatedSchema,
} from '../components'

export const getUsageAttributionTypes = os
  .route({
    method: 'GET',
    path: '/usage_attribution_types',
    tags: ['usage_attribution_types'],
    summary: 'List all usage attribution types',
    description: 'This endpoint retrieves all the usage attribution types of the organization.',
    successDescription: 'List of usage attribution types',
  })
  .input(
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      role: v.optional(UsageAttributionTypeRoleEnumSchema),
      search_term: v.optional(v.pipe(v.string(), v.metadata({ examples: ['team'] }))),
    }),
  )
  .output(UsageAttributionTypesPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsageAttributionTypes = os
  .route({
    method: 'POST',
    path: '/usage_attribution_types',
    tags: ['usage_attribution_types'],
    summary: 'Create a usage attribution type',
    description:
      'This endpoint creates a usage attribution type. A usage attribution type is a level of the account tree that usage can be attributed to, based on the keys of the event properties.',
    successDescription: 'Usage attribution type created',
  })
  .input(UsageAttributionTypeCreateInputSchema)
  .output(UsageAttributionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsageAttributionTypesCode = os
  .route({
    method: 'GET',
    path: '/usage_attribution_types/{code}',
    tags: ['usage_attribution_types'],
    summary: 'Retrieve a usage attribution type',
    description: 'This endpoint retrieves an existing usage attribution type by its code.',
    successDescription: 'Usage attribution type',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }))
  .output(UsageAttributionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsageAttributionTypesCode = os
  .route({
    method: 'PUT',
    path: '/usage_attribution_types/{code}',
    tags: ['usage_attribution_types'],
    summary: 'Update a usage attribution type',
    description:
      'This endpoint updates an existing usage attribution type. Only the fields present in the payload are updated. Once usage is attributed to the type, only its `name`, `description` and `attribution_keys` can be changed.',
    successDescription: 'Usage attribution type updated',
  })
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['team'] })),
      usage_attribution_type: UsageAttributionTypeBaseInputSchema,
    }),
  )
  .output(UsageAttributionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsageAttributionTypesCode = os
  .route({
    method: 'DELETE',
    path: '/usage_attribution_types/{code}',
    tags: ['usage_attribution_types'],
    summary: 'Delete a usage attribution type',
    description:
      'This endpoint deletes an existing usage attribution type, along with the attribution values recorded for it. Its children are kept.',
    successDescription: 'Usage attribution type deleted',
  })
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['team'] })) }))
  .output(UsageAttributionTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
