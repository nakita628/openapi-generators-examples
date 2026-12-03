import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DirectionSchema,
  MdrGetDetailResponseSchema,
  MdrMessageBodyResponseSchema,
  MessageStatusSchema,
  MessageTypeSchema,
  ProductSchema,
} from '../components'

export const getMessageDetailRecords = os
  .route({
    method: 'GET',
    path: '/message_detail_records',
    tags: ['MDR Search (Beta)'],
    summary: 'Fetch messaging detail records.',
    description: 'Fetch all Mdr records ',
    successDescription: 'Successful',
  })
  .input(
    type({
      start_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      end_date: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'id?': type('string').describe('Message uuid'),
      'direction?': DirectionSchema,
      'outbound_profile_id?': type('string').describe(
        'Configured profile id. New profiles can be created and configured on Telnyx portal',
      ),
      'cld?': type('string').describe('Destination number'),
      'cli?': type('string').describe('Origination number'),
      'status?': MessageStatusSchema,
      'message_type?': MessageTypeSchema,
      'country_iso?': type('string').describe('Destination number ISO country code'),
      'error?': type('string').describe('Reported error code'),
      'normalized_carrier?': type('string').describe('Carrier'),
      'tag?': type('string').describe('Specified tag'),
      'mcc?': type('string').describe('Mobile country code'),
      'mnc?': type('string').describe('Mobile network code'),
      'product?': ProductSchema,
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 50',
        ),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe(
          "Field used to order the data. If no field is specified, default value is 'created_at'",
        ),
    }),
  )
  .output(MdrGetDetailResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMessageDetailRecordsIdMessageBody = os
  .route({
    method: 'GET',
    path: '/message_detail_records/{id}/message_body',
    tags: ['MDR Search (Beta)'],
    summary: 'Fetch message body by id.',
    description: 'Fetch Mdr message body ',
    successDescription: 'Successful',
  })
  .input(type({ id: type('string') }))
  .output(MdrMessageBodyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
