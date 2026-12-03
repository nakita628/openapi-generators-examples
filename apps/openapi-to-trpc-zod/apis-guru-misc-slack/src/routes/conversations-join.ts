import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsJoinRouter = t.router({
  postConversationsJoin: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
