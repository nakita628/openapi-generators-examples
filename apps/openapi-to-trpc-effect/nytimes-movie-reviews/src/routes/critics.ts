import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CriticSchema } from '../components'

const t = initTRPC.create()

export const criticsRouter = t.router({
  getCriticsResourceTypeJson: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ 'resource-type': Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          copyright: Schema.optionalKey(Schema.String),
          num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          results: Schema.optionalKey(Schema.Array(CriticSchema)),
          status: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
