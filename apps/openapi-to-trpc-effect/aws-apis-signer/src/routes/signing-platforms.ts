import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetSigningPlatformResponseSchema, ListSigningPlatformsResponseSchema } from '../components'

const t = initTRPC.create()

export const signingPlatformsRouter = t.router({
  getSigningPlatformsPlatformId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ platformId: Schema.String })))
    .output(Schema.toStandardSchemaV1(GetSigningPlatformResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSigningPlatforms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(Schema.String),
          partner: Schema.optionalKey(Schema.String),
          target: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(25),
            ),
          ),
          nextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListSigningPlatformsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
