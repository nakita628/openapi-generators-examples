import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ booklet_id: BookletIdSchema }))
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
  .input(v.object({ booklet_id: BookletIdSchema }))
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
      campaign_id: v.optional(CampaignIdSchema),
      status: v.optional(StatusSchema),
    }),
  )
  .output(
    v.intersect([
      ListSchema,
      v.partial(
        v.object({ data: v.pipe(v.array(BookletSchema), v.description('list of booklets')) }),
      ),
    ]),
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
