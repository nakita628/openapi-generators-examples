import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'

const t = initTRPC.create()

export const appsRouter = t.router({
  getAppsCount: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          totalMarketplaceEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          totalPrivateEnabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxMarketplaceApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          maxPrivateApps: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppsBuildExternalAppRequest: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          url: Schema.optionalKey(Schema.String),
          success: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
