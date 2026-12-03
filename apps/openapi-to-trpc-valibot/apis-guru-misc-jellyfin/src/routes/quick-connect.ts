import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { QuickConnectResultSchema, QuickConnectStateSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectAuthorize: t.procedure
    .input(
      v.object({ code: v.pipe(v.string(), v.description('Quick connect code to authorize.')) }),
    )
    .output(v.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectAvailable: t.procedure
    .input(v.partial(v.object({ status: QuickConnectStateSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(
      v.object({
        secret: v.pipe(
          v.string(),
          v.description('Secret previously returned from the Initiate endpoint.'),
        ),
      }),
    )
    .output(QuickConnectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectDeauthorize: t.procedure
    .output(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectInitiate: t.procedure.output(QuickConnectResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuickConnectStatus: t.procedure.output(QuickConnectStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
