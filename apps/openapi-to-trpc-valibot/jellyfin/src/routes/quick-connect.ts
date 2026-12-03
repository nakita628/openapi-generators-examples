import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuickConnectResultSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectAuthorize: t.procedure
    .input(
      v.object({
        code: v.string(),
        userId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
      }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(v.object({ secret: v.string() }))
    .output(QuickConnectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectEnabled: t.procedure.output(v.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectInitiate: t.procedure.output(QuickConnectResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
