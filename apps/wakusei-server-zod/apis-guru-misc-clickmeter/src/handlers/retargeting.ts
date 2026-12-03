import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      name: z.string().exactOptional(),
      script: z.string().exactOptional(),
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
  .input(z.object({ id: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(20)
        .exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      onlyFavorites: z.stringbool().exactOptional(),
      sortBy: z.string().exactOptional(),
      sortDirection: z.enum(['asc', 'desc']).exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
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
    z.object({
      id: z.coerce.bigint().pipe(z.int64()),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      tags: z.string().exactOptional(),
      textSearch: z.string().exactOptional(),
      onlyFavorites: z.stringbool().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
