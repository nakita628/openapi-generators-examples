import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      after: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      after_id: v.optional(v.string()),
      after_code: v.optional(v.string()),
      before: v.optional(v.string()),
      before_id: v.optional(v.string()),
      before_code: v.optional(v.string()),
      from: v.optional(v.string()),
      from_id: v.optional(v.string()),
      from_code: v.optional(v.string()),
      id_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      ),
      populate: v.optional(v.string()),
      results_only: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === '' ? undefined : input)),
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      ),
      select: v.optional(v.string()),
      sort: v.optional(v.optional(v.string(), '-id')),
      until: v.optional(v.string()),
      until_id: v.optional(v.string()),
      timeout_s: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      until_code: v.optional(v.string()),
      id: v.optional(IdReadOnlySchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      code_hex: v.optional(CodeHexSchema),
      is_present: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      label: v.optional(LabelSchema),
      location: v.optional(IdReadOnlySchema),
      metadata: v.optional(v.string()),
      move_count: v.optional(MoveCountSchema),
      protocol: v.optional(ItemProtocolSchema),
      sets: v.optional(IdReadOnlySchema),
      technology: v.optional(TechnologySchema),
      text: v.optional(v.string()),
      time_last_present: v.optional(v.string()),
      time_moved: v.optional(TimeMovedSchema),
      type: v.optional(ItemTypeSchema),
    }),
  )
  .output(
    v.intersect([ResponseEnvelopeSchema, v.partial(v.object({ results: v.array(ItemSchema) }))]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      config_request: v.optional(ConfigRequestSchema),
      custom: v.optional(CustomSchema),
      label: v.optional(LabelSchema),
      location_request: v.optional(LocationRequestSchema),
      metadata: v.optional(MetadataSchema),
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
  .input(v.object({ id: v.string() }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
