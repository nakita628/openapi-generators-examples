import { os } from '@orpc/server'
import * as v from 'valibot'
import { InboxRecipientEntitySchema } from '../components'

export const getInboxRecipients = os
  .route({
    method: 'GET',
    path: '/inbox_recipients',
    tags: ['inbox_recipients'],
    summary: 'List Inbox Recipients',
    description: 'List Inbox Recipients',
    successDescription: 'A list of InboxRecipients objects.',
  })
  .input(
    v.object({
      user_id: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      cursor: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      ),
      sort_by: v.optional(v.object({})),
      filter: v.optional(v.object({})),
      filter_gt: v.optional(v.object({})),
      filter_gteq: v.optional(v.object({})),
      filter_like: v.optional(v.object({})),
      filter_lt: v.optional(v.object({})),
      filter_lteq: v.optional(v.object({})),
      inbox_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  )
  .output(v.array(InboxRecipientEntitySchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postInboxRecipients = os
  .route({
    method: 'POST',
    path: '/inbox_recipients',
    tags: ['inbox_recipients'],
    summary: 'Create Inbox Recipient',
    description: 'Create Inbox Recipient',
    successStatus: 201,
    successDescription: 'The InboxRecipients object.',
  })
  .output(InboxRecipientEntitySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
