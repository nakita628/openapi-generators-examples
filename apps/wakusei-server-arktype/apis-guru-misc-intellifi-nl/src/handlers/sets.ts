import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'metadata?': type('string'),
      'text?': type('string'),
      'total?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sha1?': type('string'),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemListSchema).array() })))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'custom?': CustomSchema,
      'label?': LabelSchema,
      'list?': UrlSchema,
      'metadata?': MetadataSchema,
      'sha1?': type('string').describe(
        'The sha1 checksum of the list. This will change when the list is mutated.',
      ),
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'total?': type('number.integer').describe('Total amount of items in this set'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), itemId: type('string') }))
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
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'id_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'populate?': type('string'),
      'results_only?': type('unknown').pipe(
        (data) => (data === '' ? undefined : data),
        type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      ),
      'select?': type('string'),
      'sort?': type('string'),
      'until?': type('string'),
      'until_id?': type('string'),
      'timeout_s?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'label?': LabelSchema,
      'metadata?': type('string'),
      'text?': type('string'),
      'total?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(SpotListSchema).array() })))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'custom?': CustomSchema,
      'label?': LabelSchema,
      'list?': UrlSchema,
      'metadata?': MetadataSchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'total?': type('number.integer').describe('Total amount of spots in this set'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string'), itemId: type('string') }))
  .output(ResponseListResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
