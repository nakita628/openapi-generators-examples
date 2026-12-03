import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  LetterDeletionSchema,
  LetterSchema,
  ListSchema,
  LtrIdSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getLettersLtrId = os
  .route({
    method: 'GET',
    path: '/letters/{ltr_id}',
    tags: ['Letters'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing letter. You need only supply the unique letter identifier that was returned upon letter creation.',
    successDescription: 'Returns a letter object',
  })
  .input(type({ ltr_id: LtrIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLettersLtrId = os
  .route({
    method: 'DELETE',
    path: '/letters/{ltr_id}',
    tags: ['Letters'],
    summary: 'Cancel',
    description:
      'Completely removes a letter from production. This can only be done if the letter has a `send_date` and the `send_date` has not yet passed. If the letter is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(type({ ltr_id: LtrIdSchema }))
  .output(LetterDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLetters = os
  .route({
    method: 'GET',
    path: '/letters',
    tags: ['Letters'],
    summary: 'List',
    description:
      'Returns a list of your letters. The letters are returned sorted by creation date, with the most recently created letters appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` letters. Each entry in the array is a separate letter. The previous and next page of letters can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively. If no more letters are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      'color?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    type(ListSchema).and(type({ 'data?': type(LetterSchema).array().describe('list of letters') })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postLetters = os
  .route({
    method: 'POST',
    path: '/letters',
    tags: ['Letters'],
    summary: 'Create',
    description: 'Creates a new letter given information',
    successDescription: 'Returns a letter object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
