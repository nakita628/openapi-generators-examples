import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      user_id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      sort_by: z.object({}).exactOptional(),
      filter: z.object({}).exactOptional(),
      filter_gt: z.object({}).exactOptional(),
      filter_gteq: z.object({}).exactOptional(),
      filter_like: z.object({}).exactOptional(),
      filter_lt: z.object({}).exactOptional(),
      filter_lteq: z.object({}).exactOptional(),
      inbox_id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      ),
    }),
  )
  .output(z.array(InboxRecipientEntitySchema))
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
