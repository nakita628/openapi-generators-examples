import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const conversationsCloseRouter = t.router({
  postConversationsClose: t.procedure
    .output(
      v.pipe(
        v.strictObject({
          already_closed: v.optional(v.boolean()),
          no_op: v.optional(v.boolean()),
          ok: DefsOkTrueSchema,
        }),
        v.description('Schema for successful response conversations.close method'),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
