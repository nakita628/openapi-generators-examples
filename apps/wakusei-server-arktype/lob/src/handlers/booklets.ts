import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  BookletDeletionSchema,
  BookletIdSchema,
  BookletSchema,
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getBookletsBookletId = os
  .route({
    method: 'GET',
    path: '/booklets/{booklet_id}',
    tags: ['Booklets'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing booklet. You need to only supply the unique booklet identifier that was returned upon booklet creation.',
    successDescription: 'Returns a booklet object',
  })
  .input(type({ booklet_id: BookletIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteBookletsBookletId = os
  .route({
    method: 'DELETE',
    path: '/booklets/{booklet_id}',
    tags: ['Booklets'],
    summary: 'Delete',
    description:
      "Completely removes a booklet from production. This can only be done if the booklet's `send_date` has not yet passed. If the booklet is successfully canceled, you will not be charged for it.",
    successDescription: 'Deleted',
  })
  .input(type({ booklet_id: BookletIdSchema }))
  .output(BookletDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getBooklets = os
  .route({
    method: 'GET',
    path: '/booklets',
    tags: ['Booklets'],
    summary: 'List',
    description:
      'Returns a list of your booklets. The booklets are returned sorted by creation date, with the most recently created booklets appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` booklets. Each entry in the array is a separate booklet. The previous and next page of booklets can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more booklets are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      'send_date?': SendDateSchema,
      'mail_type?': MailTypeSchema,
      'sort_by?': type(
        type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
      ).and('unknown | unknown'),
      'campaign_id?': CampaignIdSchema,
      'status?': StatusSchema,
    }),
  )
  .output(
    type(ListSchema).and(
      type({ 'data?': type(BookletSchema).array().describe('list of booklets') }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postBooklets = os
  .route({
    method: 'POST',
    path: '/booklets',
    tags: ['Booklets'],
    summary: 'Create',
    description: 'Creates a new booklet.',
    successDescription: 'Returns a booklet object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
