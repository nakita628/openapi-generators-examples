import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const pairRouter = t.router({
  getPairSimJaccardId1Id2: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id2: Schema.String,
          id1: Schema.String,
          object_category: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
