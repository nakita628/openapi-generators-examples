import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ ltr_id: LtrIdSchema }))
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
  .input(v.object({ ltr_id: LtrIdSchema }))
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
      ),
      'before/after': v.optional(
        v.intersect([
          v.partial(
            v.object({
              before: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                ),
              ),
              after: v.pipe(
                v.string(),
                v.description(
                  'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                ),
              ),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      date_created: v.optional(DateFilterSchema),
      metadata: v.optional(MetadataSchema),
      campaign_id: v.optional(CampaignIdSchema),
      status: v.optional(StatusSchema),
      color: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      scheduled: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      send_date: v.optional(SendDateSchema),
      mail_type: v.optional(MailTypeSchema),
      sort_by: v.optional(
        v.intersect([
          v.partial(
            v.object({
              date_created: v.picklist(['asc', 'desc']),
              send_date: v.picklist(['asc', 'desc']),
            }),
          ),
          v.union([v.any(), v.any()]),
        ]),
      ),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({ data: v.pipe(v.array(LetterSchema), v.description('list of letters')) }),
      ),
    ]),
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
    v.object({
      idempotency_key: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.metadata({ examples: ['026e7634-24d7-486c-a0bb-4a17fd0eebc5'] }),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
