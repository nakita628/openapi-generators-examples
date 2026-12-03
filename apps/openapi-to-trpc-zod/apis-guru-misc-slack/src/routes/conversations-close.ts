import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsCloseRouter = t.router({
  postConversationsClose: t.procedure
    .output(
      z
        .strictObject({
          already_closed: z.boolean().exactOptional(),
          no_op: z.boolean().exactOptional(),
          ok: DefsOkTrueSchema,
        })
        .meta({ description: 'Schema for successful response conversations.close method' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
