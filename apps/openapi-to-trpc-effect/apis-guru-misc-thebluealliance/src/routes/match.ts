import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MatchSchema, MatchSimpleSchema, ZebraSchema } from '../components'

const t = initTRPC.create()

export const matchRouter = t.router({
  getMatchMatchKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeySimple: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatchSimpleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyTimeseries: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatchMatchKeyZebraMotionworks: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })))
    .output(Schema.toStandardSchemaV1(ZebraSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
