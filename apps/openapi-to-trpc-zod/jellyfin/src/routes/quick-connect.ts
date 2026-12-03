import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuickConnectResultSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectAuthorize: t.procedure
    .input(z.object({ code: z.string(), userId: z.uuid().exactOptional() }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(z.object({ secret: z.string() }))
    .output(QuickConnectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectEnabled: t.procedure.output(z.boolean()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectInitiate: t.procedure.output(QuickConnectResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
