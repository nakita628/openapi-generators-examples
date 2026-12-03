import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EaseeChargerSchema, OmmetersSchema } from '../components'

const t = initTRPC.create()

export const alternativeRouter = t.router({
  getAlternativeEaseeLastSessions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          username: Schema.optionalKey(Schema.String),
          password: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOcppLastSessions: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(EaseeChargerSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOpenmeterActivities: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOpenmeterMeters: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAlternativeOpenmeterReadings: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(OmmetersSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
