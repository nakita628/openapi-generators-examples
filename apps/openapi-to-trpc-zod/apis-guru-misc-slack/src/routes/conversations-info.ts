import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema, ObjsConversationSchema } from '../components'

const t = initTRPC.create()

export const conversationsInfoRouter = t.router({
  getConversationsInfo: t.procedure
    .input(
      z.object({
        token: z.string().exactOptional(),
        channel: z.string().exactOptional(),
        include_locale: z.boolean().exactOptional(),
        include_num_members: z.boolean().exactOptional(),
      }),
    )
    .output(
      z
        .strictObject({ channel: ObjsConversationSchema, ok: DefsOkTrueSchema })
        .meta({ description: 'Schema for successful response conversations.info' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
