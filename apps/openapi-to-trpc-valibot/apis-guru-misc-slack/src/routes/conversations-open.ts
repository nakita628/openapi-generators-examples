import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsOpenRouter = t.router({
  postConversationsOpen: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          already_open: v.optional(v.boolean()),
          channel: v.any(),
          no_op: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
        }),
        v.description(
          'Schema for successful response from conversations.open method when opening channels, ims, mpims',
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
