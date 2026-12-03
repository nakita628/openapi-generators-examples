import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RouteResponseSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  postMatch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          gps_accuracy: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          vehicle: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RouteResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
