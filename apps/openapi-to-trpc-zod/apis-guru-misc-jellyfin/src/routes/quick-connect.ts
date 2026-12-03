import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { QuickConnectResultSchema, QuickConnectStateSchema } from '../components'

const t = initTRPC.create()

export const QuickConnectRouter = t.router({
  postQuickConnectActivate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postQuickConnectAuthorize: t.procedure
    .input(z.object({ code: z.string().meta({ description: 'Quick connect code to authorize.' }) }))
    .output(z.boolean())
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectAvailable: t.procedure
    .input(z.object({ status: QuickConnectStateSchema.exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getQuickConnectConnect: t.procedure
    .input(
      z.object({
        secret: z
          .string()
          .meta({ description: 'Secret previously returned from the Initiate endpoint.' }),
      }),
    )
    .output(QuickConnectResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postQuickConnectDeauthorize: t.procedure.output(z.int32()).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuickConnectInitiate: t.procedure.output(QuickConnectResultSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getQuickConnectStatus: t.procedure.output(QuickConnectStateSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
