import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, DefsUserIdSchema } from '../components'

export const getConversationsMembers = os
  .route({
    method: 'GET',
    path: '/conversations.members',
    tags: ['conversations'],
    description: 'Retrieve members of a conversation.',
    successDescription: 'Typical paginated success response',
  })
  .input(
    z.object({
      token: z.string().exactOptional(),
      channel: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      cursor: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .strictObject({
        members: z
          .array(DefsUserIdSchema)
          .min(1)
          .refine((val) => new Set(val).size === val.length),
        ok: DefsOkTrueSchema,
        response_metadata: z.strictObject({ next_cursor: z.string() }),
      })
      .meta({ description: 'Schema for successful response conversations.members method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
