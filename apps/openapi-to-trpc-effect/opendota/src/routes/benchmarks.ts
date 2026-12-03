import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BenchmarksResponseSchema } from '../components'

const t = initTRPC.create()

export const benchmarksRouter = t.router({
  getBenchmarks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          hero_id: Schema.String,
          bracket: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          role: Schema.optionalKey(Schema.Literals(['core', 'support'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BenchmarksResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
