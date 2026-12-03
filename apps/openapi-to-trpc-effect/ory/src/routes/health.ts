import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthAlive: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHealthReady: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
