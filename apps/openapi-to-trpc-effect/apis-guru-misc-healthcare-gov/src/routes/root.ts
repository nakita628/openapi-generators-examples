import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const rootRouter = t.router({
  getPageNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStateNameMediaTypeExtension: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
