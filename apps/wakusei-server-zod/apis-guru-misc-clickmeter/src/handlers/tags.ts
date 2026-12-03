import { os } from '@orpc/server'
import * as z from 'zod'
import {
  ApiCoreDtoTagsTagSchema,
  ApiCoreResponsesCountResponceSchema,
  ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema,
  ApiCoreResponsesEntityUriSystemInt64Schema,
  SystemObjectSchema,
} from '../components'

export const getTags = os
  .route({
    method: 'GET',
    path: '/tags',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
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
      name: z.string().exactOptional(),
      datapoints: z.string().exactOptional(),
      groups: z.string().exactOptional(),
      type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTags = os
  .route({ method: 'POST', path: '/tags', tags: ['Tags'], summary: 'Create a tag' })
  .input(ApiCoreDtoTagsTagSchema)
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsCount = os
  .route({
    method: 'GET',
    path: '/tags/count',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
  })
  .input(
    z.object({
      name: z.string().exactOptional(),
      datapoints: z.string().exactOptional(),
      groups: z.string().exactOptional(),
      type: z.enum(['tp', 'tl', 'dp', 'gr']).exactOptional(),
    }),
  )
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagId = os
  .route({ method: 'GET', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Retrieve a tag' })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreDtoTagsTagSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagId = os
  .route({ method: 'DELETE', path: '/tags/{tagId}', tags: ['Tags'], summary: 'Delete a tag' })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(SystemObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdDatapoints = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/datapoints',
    tags: ['Tags'],
    summary: 'List of all the datapoints associated to the user filtered by this tag',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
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
      type: z.enum(['tp', 'tl']).exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagIdDatapoints = os
  .route({
    method: 'DELETE',
    path: '/tags/{tagId}/datapoints',
    tags: ['Tags'],
    summary: 'Delete the association of this tag with all datapoints',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdDatapointsCount = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/datapoints/count',
    tags: ['Tags'],
    summary: 'Count the datapoints associated to the user filtered by this tag',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
      type: z.enum(['tp', 'tl']).exactOptional(),
      status: z.enum(['deleted', 'active', 'paused', 'spam']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdDatapointsPatch = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/datapoints/patch',
    tags: ['Tags'],
    summary: 'Associate/Deassociate a tag with a datapoint',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
      Action: z.string().exactOptional(),
      Id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdGroups = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/groups',
    tags: ['Tags'],
    summary: 'List of all the groups associated to the user filtered by this tag.',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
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
      status: z.enum(['deleted', 'active']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntitiesResponseApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteTagsTagIdGroups = os
  .route({
    method: 'DELETE',
    path: '/tags/{tagId}/groups',
    tags: ['Tags'],
    summary: 'Delete the association of this tag with all groups',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()) }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTagsTagIdGroupsCount = os
  .route({
    method: 'GET',
    path: '/tags/{tagId}/groups/count',
    tags: ['Tags'],
    summary: 'Count the groups associated to the user filtered by this tag',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
      status: z.enum(['deleted', 'active']).exactOptional(),
      textSearch: z.string().exactOptional(),
      createdAfter: z.string().exactOptional(),
      createdBefore: z.string().exactOptional(),
    }),
  )
  .output(ApiCoreResponsesCountResponceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdGroupsPatch = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/groups/patch',
    tags: ['Tags'],
    summary: 'Associate/Deassociate a tag with a group',
  })
  .input(
    z.object({
      tagId: z.coerce.bigint().pipe(z.int64()),
      Action: z.string().exactOptional(),
      Id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
    }),
  )
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTagsTagIdName = os
  .route({
    method: 'PUT',
    path: '/tags/{tagId}/name',
    tags: ['Tags'],
    summary: 'Fast patch a tag name',
  })
  .input(z.object({ tagId: z.coerce.bigint().pipe(z.int64()), Text: z.string().exactOptional() }))
  .output(ApiCoreResponsesEntityUriSystemInt64Schema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
