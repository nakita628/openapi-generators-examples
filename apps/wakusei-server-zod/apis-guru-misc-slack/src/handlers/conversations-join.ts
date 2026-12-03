import { os } from '@orpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

export const postConversationsJoin = os
  .route({
    method: 'POST',
    path: '/conversations.join',
    tags: ['conversations'],
    description: 'Joins an existing conversation.',
    successDescription: 'Typical success response',
  })
  .output(
    z
      .strictObject({
        channel: ObjsConversationSchema,
        ok: DefsOkTrueSchema,
        response_metadata: z
          .object({
            warnings: z
              .array(z.string())
              .min(1)
              .refine((val) => new Set(val).size === val.length)
              .exactOptional(),
          })
          .exactOptional(),
        warning: z.string().exactOptional(),
      })
      .meta({ description: 'Schema for successful response from conversations.join method' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
