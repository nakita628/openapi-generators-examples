import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CustomSchema,
  IdReadOnlySchema,
  ItemListSchema,
  LabelSchema,
  ListOfItemIdsSchema,
  MetadataSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  ResponseListResourceSchema,
  SpotListSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
  UrlSchema,
} from '../components'

export const getSetsItemlists = os
  .route({
    method: 'GET',
    path: '/sets/itemlists',
    tags: ['sets'],
    summary: 'Get all item lists',
    successDescription: 'A JSON object containing a list of item lists',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      metadata: z.string().exactOptional(),
      text: z.string().exactOptional(),
      total: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      sha1: z.string().exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(ItemListSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetsItemlists = os
  .route({
    method: 'POST',
    path: '/sets/itemlists',
    tags: ['sets'],
    summary: 'Create item list',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(ItemListSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsItemlistsId = os
  .route({
    method: 'GET',
    path: '/sets/itemlists/{id}',
    tags: ['sets'],
    summary: 'Get item list',
    successDescription: 'A JSON object containing the item list',
  })
  .input(z.object({ id: z.string() }))
  .output(ItemListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetsItemlistsId = os
  .route({
    method: 'PUT',
    path: '/sets/itemlists/{id}',
    tags: ['sets'],
    summary: 'Update existing item list',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      custom: CustomSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      list: UrlSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      sha1: z
        .string()
        .meta({
          description: 'The sha1 checksum of the list. This will change when the list is mutated.',
          readOnly: true,
        })
        .exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      total: z
        .int()
        .meta({ description: 'Total amount of items in this set', examples: [2], readOnly: true })
        .exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetsItemlistsId = os
  .route({
    method: 'DELETE',
    path: '/sets/itemlists/{id}',
    tags: ['sets'],
    summary: 'Delete item list',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsItemlistsIdIds = os
  .route({
    method: 'GET',
    path: '/sets/itemlists/{id}/ids',
    tags: ['sets'],
    summary: 'Get item ids for this list',
    successDescription: 'An array object containing the item ids for this list',
  })
  .input(z.object({ id: z.string() }))
  .output(ListOfItemIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetsItemlistsIdIds = os
  .route({
    method: 'POST',
    path: '/sets/itemlists/{id}/ids',
    tags: ['sets'],
    summary: 'Add items to an existing list',
    successDescription:
      'A JSON object containing the status and the total amount of items in the newly added list',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetsItemlistsIdIdsItemId = os
  .route({
    method: 'DELETE',
    path: '/sets/itemlists/{id}/ids/{itemId}',
    tags: ['sets'],
    summary: 'Delete item from list',
    successDescription:
      'A JSON object containing the status and the total amount of items in the list',
  })
  .input(z.object({ id: z.string(), itemId: z.string() }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSpotlists = os
  .route({
    method: 'GET',
    path: '/sets/spotlists',
    tags: ['sets'],
    summary: 'Get all spot lists',
    successDescription: 'A JSON object containing a list of spot lists',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      id_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(100)
        .exactOptional(),
      populate: z.string().exactOptional(),
      results_only: z
        .preprocess((val) => (val === '' ? undefined : val), z.stringbool().default(false))
        .exactOptional(),
      select: z.string().exactOptional(),
      sort: z.string().default('-id').exactOptional(),
      until: z.string().exactOptional(),
      until_id: z.string().exactOptional(),
      timeout_s: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      metadata: z.string().exactOptional(),
      text: z.string().exactOptional(),
      total: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(SpotListSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetsSpotlists = os
  .route({
    method: 'POST',
    path: '/sets/spotlists',
    tags: ['sets'],
    summary: 'Create spot list',
    successStatus: 201,
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(ItemListSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSpotlistsId = os
  .route({
    method: 'GET',
    path: '/sets/spotlists/{id}',
    tags: ['sets'],
    summary: 'Info for a specific spot list',
    successDescription: 'A JSON object containing the spot list',
  })
  .input(z.object({ id: z.string() }))
  .output(SpotListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putSetsSpotlistsId = os
  .route({
    method: 'PUT',
    path: '/sets/spotlists/{id}',
    tags: ['sets'],
    summary: 'Update existing spot list',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      custom: CustomSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      list: UrlSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      total: z
        .int()
        .meta({ description: 'Total amount of spots in this set', examples: [2], readOnly: true })
        .exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetsSpotlistsId = os
  .route({
    method: 'DELETE',
    path: '/sets/spotlists/{id}',
    tags: ['sets'],
    summary: 'Delete spot list',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSetsSpotlistsIdIds = os
  .route({
    method: 'GET',
    path: '/sets/spotlists/{id}/ids',
    tags: ['sets'],
    summary: 'Get spot ids for this list',
    successDescription: 'An array object containing the item ids for this list',
  })
  .input(z.object({ id: z.string() }))
  .output(ListOfItemIdsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSetsSpotlistsIdIds = os
  .route({
    method: 'POST',
    path: '/sets/spotlists/{id}/ids',
    tags: ['sets'],
    summary: 'Add spots to an existing list',
    successDescription:
      'A JSON object containing the status and the total amount of items in the newly added list',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSetsSpotlistsIdIdsItemId = os
  .route({
    method: 'DELETE',
    path: '/sets/spotlists/{id}/ids/{itemId}',
    tags: ['sets'],
    summary: 'Delete spot from list',
    successDescription:
      'A JSON object containing the status and the total amount of items in the list',
  })
  .input(z.object({ id: z.string(), itemId: z.string() }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
