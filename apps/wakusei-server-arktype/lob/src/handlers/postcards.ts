import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  PostcardDeletionSchema,
  PostcardSchema,
  PostcardSizeSchema,
  PscIdSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getPostcardsPscId = os
  .route({
    method: 'GET',
    path: '/postcards/{psc_id}',
    tags: ['Postcards'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing postcard. You need only supply the unique customer identifier that was returned upon postcard creation.',
    successDescription: 'Returns a postcard object',
  })
  .input(type({ psc_id: PscIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePostcardsPscId = os
  .route({
    method: 'DELETE',
    path: '/postcards/{psc_id}',
    tags: ['Postcards'],
    summary: 'Cancel',
    description:
      'Completely removes a postcard from production. This can only be done if the postcard has a `send_date` and the `send_date` has not yet passed. If the postcard is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(type({ psc_id: PscIdSchema }))
  .output(PostcardDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPostcards = os
  .route({
    method: 'GET',
    path: '/postcards',
    tags: ['Postcards'],
    summary: 'List',
    description:
      'Returns a list of your postcards. The addresses are returned sorted by creation date, with the most recently created addresses appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` postcards. Each entry in the array is a separate postcard. The previous and next page of postcards can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more postcards are available beyond the current set of returned results, the `next_url` field will be empty.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'before/after?': type(
        type({
          'before?': type('string').describe(
            'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
          ),
          'after?': type('string').describe(
            'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
          ),
        }),
      ).and('unknown | unknown'),
      'include?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'date_created?': DateFilterSchema,
      'metadata?': MetadataSchema,
      'campaign_id?': CampaignIdSchema,
      'status?': StatusSchema,
      'size?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(PostcardSizeSchema).array(),
      ),
      'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'send_date?': SendDateSchema,
      'mail_type?': MailTypeSchema,
      'sort_by?': type(
        type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
      ).and('unknown | unknown'),
    }),
  )
  .output(
    type(ListSchema).and(
      type({ 'data?': type(PostcardSchema).array().describe('list of postcards') }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPostcards = os
  .route({
    method: 'POST',
    path: '/postcards',
    tags: ['Postcards'],
    summary: 'Create',
    description: 'Creates a new postcard given information',
    successDescription: 'Returns a postcard object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
