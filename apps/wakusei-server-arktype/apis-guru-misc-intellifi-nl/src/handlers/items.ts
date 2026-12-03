import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'after?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'after_id?': type('string'),
      'after_code?': type('string'),
      'before?': type('string'),
      'before_id?': type('string'),
      'before_code?': type('string'),
      'from?': type('string'),
      'from_id?': type('string'),
      'from_code?': type('string'),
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
      'until_code?': type('string'),
      'id?': IdReadOnlySchema,
      'time_created?': TimeCreatedSchema,
      'time_updated?': TimeUpdatedSchema,
      'code_hex?': CodeHexSchema,
      'is_present?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'label?': LabelSchema,
      'location?': IdReadOnlySchema,
      'metadata?': type('string'),
      'move_count?': MoveCountSchema,
      'protocol?': ItemProtocolSchema,
      'sets?': IdReadOnlySchema,
      'technology?': TechnologySchema,
      'text?': type('string'),
      'time_last_present?': type('string'),
      'time_moved?': TimeMovedSchema,
      'type?': ItemTypeSchema,
    }),
  )
  .output(type(ResponseEnvelopeSchema).and(type({ 'results?': type(ItemSchema).array() })))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'config_request?': ConfigRequestSchema,
      'custom?': CustomSchema,
      'label?': LabelSchema,
      'location_request?': LocationRequestSchema,
      'metadata?': MetadataSchema,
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
  .input(type({ id: type('string') }))
  .output(ResponseDefaultResourceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
