import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CodeHexSchema,
  ConfigRequestSchema,
  CustomSchema,
  IdReadOnlySchema,
  ItemProtocolSchema,
  ItemSchema,
  ItemTypeSchema,
  LabelSchema,
  LocationRequestSchema,
  MetadataSchema,
  MoveCountSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from '../components'

export const getItems = os
  .route({
    method: 'GET',
    path: '/items',
    tags: ['items'],
    summary: 'Get all items',
    successDescription: 'A JSON object containing a list of items',
  })
  .input(
    z.object({
      after: z.iso.datetime({ offset: true }).exactOptional(),
      after_id: z.string().exactOptional(),
      after_code: z.string().exactOptional(),
      before: z.string().exactOptional(),
      before_id: z.string().exactOptional(),
      before_code: z.string().exactOptional(),
      from: z.string().exactOptional(),
      from_id: z.string().exactOptional(),
      from_code: z.string().exactOptional(),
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
      until_code: z.string().exactOptional(),
      id: IdReadOnlySchema.exactOptional(),
      time_created: TimeCreatedSchema.exactOptional(),
      time_updated: TimeUpdatedSchema.exactOptional(),
      code_hex: CodeHexSchema.exactOptional(),
      is_present: z.stringbool().exactOptional(),
      label: LabelSchema.exactOptional(),
      location: IdReadOnlySchema.exactOptional(),
      metadata: z.string().exactOptional(),
      move_count: MoveCountSchema.exactOptional(),
      protocol: ItemProtocolSchema.exactOptional(),
      sets: IdReadOnlySchema.exactOptional(),
      technology: TechnologySchema.exactOptional(),
      text: z.string().exactOptional(),
      time_last_present: z.string().exactOptional(),
      time_moved: TimeMovedSchema.exactOptional(),
      type: ItemTypeSchema.exactOptional(),
    }),
  )
  .output(
    z.intersection(
      ResponseEnvelopeSchema,
      z.object({ results: z.array(ItemSchema).exactOptional() }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postItems = os
  .route({
    method: 'POST',
    path: '/items',
    tags: ['items'],
    summary: 'Create item',
    successDescription: 'A JSON object containing the newly added resource',
  })
  .input(ItemSchema)
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getItemsId = os
  .route({
    method: 'GET',
    path: '/items/{id}',
    tags: ['items'],
    summary: 'Get item',
    successDescription: 'A JSON object containing the items',
  })
  .input(z.object({ id: z.string() }))
  .output(ItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putItemsId = os
  .route({
    method: 'PUT',
    path: '/items/{id}',
    tags: ['items'],
    summary: 'Update existing item',
    successDescription: 'A JSON object containing the modified resource',
  })
  .input(
    z.object({
      id: z.string(),
      config_request: ConfigRequestSchema.exactOptional(),
      custom: CustomSchema.exactOptional(),
      label: LabelSchema.exactOptional(),
      location_request: LocationRequestSchema.exactOptional(),
      metadata: MetadataSchema.exactOptional(),
    }),
  )
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteItemsId = os
  .route({
    method: 'DELETE',
    path: '/items/{id}',
    tags: ['items'],
    summary: 'Delete item',
    successDescription: 'A JSON object containing the deleted resource',
  })
  .input(z.object({ id: z.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
