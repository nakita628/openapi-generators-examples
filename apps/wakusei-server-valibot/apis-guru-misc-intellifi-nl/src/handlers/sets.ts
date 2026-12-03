import { os } from '@orpc/server'
import * as v from 'valibot'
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
      before: v.optional(v.string()),
      before_id: v.optional(v.string()),
      from: v.optional(v.string()),
      from_id: v.optional(v.string()),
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
      id: v.optional(IdReadOnlySchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      label: v.optional(LabelSchema),
      metadata: v.optional(v.string()),
      text: v.optional(v.string()),
      total: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      sha1: v.optional(v.string()),
    }),
  )
  .output(
    v.intersect([
      ResponseEnvelopeSchema,
      v.partial(v.object({ results: v.array(ItemListSchema) })),
    ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      custom: v.optional(CustomSchema),
      label: v.optional(LabelSchema),
      list: v.optional(UrlSchema),
      metadata: v.optional(MetadataSchema),
      sha1: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The sha1 checksum of the list. This will change when the list is mutated.',
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      total: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total amount of items in this set'),
          v.metadata({ examples: [2], readOnly: true }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), itemId: v.string() }))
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
      before: v.optional(v.string()),
      before_id: v.optional(v.string()),
      from: v.optional(v.string()),
      from_id: v.optional(v.string()),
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
      id: v.optional(IdReadOnlySchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      label: v.optional(LabelSchema),
      metadata: v.optional(v.string()),
      text: v.optional(v.string()),
      total: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  )
  .output(
    v.intersect([
      ResponseEnvelopeSchema,
      v.partial(v.object({ results: v.array(SpotListSchema) })),
    ]),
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.string(),
      custom: v.optional(CustomSchema),
      label: v.optional(LabelSchema),
      list: v.optional(UrlSchema),
      metadata: v.optional(MetadataSchema),
      time_created: v.optional(TimeCreatedSchema),
      time_updated: v.optional(TimeUpdatedSchema),
      total: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total amount of spots in this set'),
          v.metadata({ examples: [2], readOnly: true }),
        ),
      ),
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ id: v.string(), itemId: v.string() }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
