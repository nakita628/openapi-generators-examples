import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  EndpointGetAudiencesIDSchema,
  EndpointGetAudiencesSchema,
  EndpointPostAudiencesIDMembershipsSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(0)),
          ),
          limit: Schema.Number.check(Schema.isInt32()).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetAudiencesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Array(
            Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
          ).check(Schema.isMaxLength(100)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointGetAudiencesIDSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiencesIDMemberships: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ID: Schema.Number.check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(1)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EndpointPostAudiencesIDMembershipsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
