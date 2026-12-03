import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignIdSchema,
  DateFilterSchema,
  ListSchema,
  MailTypeSchema,
  MetadataSchema,
  SelfMailerDeletionSchema,
  SelfMailerSchema,
  SelfMailerSizeSchema,
  SendDateSchema,
  SfmIdSchema,
  StatusSchema,
} from '../components'

export const getSelfMailersSfmId = os
  .route({
    method: 'GET',
    path: '/self_mailers/{sfm_id}',
    tags: ['Self Mailers'],
    summary: 'Retrieve',
    description:
      'Retrieves the details of an existing self_mailer. You need only supply the unique self_mailer identifier that was returned upon self_mailer creation.',
    successDescription: 'Returns a self_mailer object',
  })
  .input(type({ sfm_id: SfmIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteSelfMailersSfmId = os
  .route({
    method: 'DELETE',
    path: '/self_mailers/{sfm_id}',
    tags: ['Self Mailers'],
    summary: 'Delete',
    description:
      'Completely removes a self mailer from production. This can only be done if the self mailer\'s `send_date` has not yet passed. If the self mailer is successfully canceled, you will not be charged for it. This feature is exclusive to certain customers. Upgrade to the appropriate <a href="https://dashboard.lob.com/#/settings/editions" target="_blank">Print & Mail Edition</a> to gain access.',
    successDescription: 'Deleted',
  })
  .input(type({ sfm_id: SfmIdSchema }))
  .output(SelfMailerDeletionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getSelfMailers = os
  .route({
    method: 'GET',
    path: '/self_mailers',
    tags: ['Self Mailers'],
    summary: 'List',
    description:
      'Returns a list of your self_mailers. The self_mailers are returned sorted by creation date, with the most recently created self_mailers appearing first.',
    successDescription:
      'A dictionary with a data property that contains an array of up to `limit` self_mailers. Each entry in the array is a separate self_mailer. The previous and next page of self_mailers can be retrieved by calling the endpoint contained in the `previous_url` and `next_url` fields in the API response respectively.<br>If no more self_mailers are available beyond the current set of returned results, the `next_url` field will be empty.',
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
      'size?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(SelfMailerSizeSchema).array(),
      ),
      'scheduled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
      type({ 'data?': type(SelfMailerSchema).array().describe('list of self_mailers') }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postSelfMailers = os
  .route({
    method: 'POST',
    path: '/self_mailers',
    tags: ['Self Mailers'],
    summary: 'Create',
    description: 'Creates a new self_mailer given information',
    successDescription: 'Returns a self_mailer object',
  })
  .input(
    type({
      'idempotency_key?': type('string').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
