import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ApiCoreDtoRetargetingRetargetingScriptSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
} from '../components'

export const getRetargeting = os
  .route({
    method: 'GET',
    path: '/retargeting',
    tags: ['Retargeting'],
    summary: 'List of all the retargeting scripts associated to the user',
  })
  .input(
    v.object({
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRetargeting = os
  .route({
    method: 'POST',
    path: '/retargeting',
    tags: ['Retargeting'],
    summary: 'Creates a retargeting script',
  })
  .input(ApiCoreDtoRetargetingRetargetingScriptSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingCount = os
  .route({
    method: 'GET',
    path: '/retargeting/count',
    tags: ['Retargeting'],
    summary: 'Retrieve count of retargeting scripts',
  })
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingId = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Get a retargeting script object',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreDtoRetargetingRetargetingScriptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRetargetingId = os
  .route({
    method: 'POST',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Updates a retargeting script',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      name: v.optional(v.string()),
      script: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteRetargetingId = os
  .route({
    method: 'DELETE',
    path: '/retargeting/{id}',
    tags: ['Retargeting'],
    summary: 'Deletes a retargeting script (and remove associations)',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingIdDatapoints = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}/datapoints',
    tags: ['Retargeting'],
    summary: 'List of all the datapoints associated to the retargeting script.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      offset: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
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
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      onlyFavorites: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      sortBy: v.optional(v.string()),
      sortDirection: v.optional(v.picklist(['asc', 'desc'])),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getRetargetingIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/retargeting/{id}/datapoints/count',
    tags: ['Retargeting'],
    summary: 'Count the datapoints associated to the retargeting script.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      status: v.optional(v.picklist(['deleted', 'active', 'paused', 'spam'])),
      tags: v.optional(v.string()),
      textSearch: v.optional(v.string()),
      onlyFavorites: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      createdAfter: v.optional(v.string()),
      createdBefore: v.optional(v.string()),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
