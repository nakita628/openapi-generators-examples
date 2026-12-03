import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GoogleAuthProviderListResponseSchema,
  GoogleAuthProviderResponseSchema,
} from '../components'

const t = initTRPC.create()

export const googleAuthProvidersRouter = t.router({
  getGoogleAuthProviders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          page_cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GoogleAuthProviderListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getGoogleAuthProvidersId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .output(Schema.toStandardSchemaV1(GoogleAuthProviderResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
