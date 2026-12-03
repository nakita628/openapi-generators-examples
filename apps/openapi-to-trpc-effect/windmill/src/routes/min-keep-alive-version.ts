import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const minKeepAliveVersionRouter = t.router({
  getMinKeepAliveVersion: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          worker: Schema.String.annotate({ description: 'minimum version for normal workers' }),
          agent: Schema.String.annotate({ description: 'minimum version for agent workers' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
