import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CheckDeletionSchema,
  CheckSchema,
  ChkIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SendDateSchema,
  StatusSchema,
} from '../components'

export const getChecks = os
  .route({
    method: 'GET',
    path: '/checks',
    tags: ['Checks'],
    summary: 'List',
    description:
      'Returns a list of your checks. The checks are returned sorted by creation date, with the most recently created checks appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` checks. Each entry in the array is a separate check. The previous and next page of checks can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more checks are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'send_date?': SendDateSchema,
      'mail_type?': MailTypeSchema,
      'sort_by?': type(
        type({ 'date_created?': "'asc' | 'desc'", 'send_date?': "'asc' | 'desc'" }),
      ).and('unknown | unknown'),
      'status?': StatusSchema,
    }),
  )
  .output(
    type(ListSchema).and(type({ 'data?': type(CheckSchema).array().describe('list of checks') })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postChecks = os
  .route({
    method: 'POST',
    path: '/checks',
    tags: ['Checks'],
    summary: 'Create',
    description: 'Creates a new check with the provided properties.',
    successDescription: 'Returns a check object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getChecksChkId = os
  .route({
    method: 'GET',
    path: '/checks/{chk_id}',
    tags: ['Checks'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing check. You need only supply the unique check identifier that was returned upon check creation.',
    successDescription: 'Returns a check object',
  })
  .input(type({ chk_id: ChkIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteChecksChkId = os
  .route({
    method: 'DELETE',
    path: '/checks/{chk_id}',
    tags: ['Checks'],
    summary: 'Cancel',
    description:
      'Completely removes a check from production. This can only be done if the check has a `send_date` and the `send_date` has not yet passed. If the check is successfully canceled, you will not be charged for it. Read more on [cancellation windows](#section/Cancellation-Windows) and [scheduling](#section/Scheduled-Mailings). Scheduling and cancellation is a premium feature. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(type({ chk_id: ChkIdSchema }))
  .output(CheckDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
