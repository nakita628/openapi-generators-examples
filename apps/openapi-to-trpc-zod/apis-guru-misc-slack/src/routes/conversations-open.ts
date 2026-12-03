import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsOpenRouter = t.router({
  postConversationsOpen: t.procedure
    .output(
      z
        .strictObject({
          already_open: z.boolean().exactOptional(),
          channel: z.any(),
          no_op: z.boolean().exactOptional(),
          ok: DefsOkTrueSchema,
        })
        .meta({
          description:
            'Schema for successful response from conversations.open method when opening channels, ims, mpims',
        }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
