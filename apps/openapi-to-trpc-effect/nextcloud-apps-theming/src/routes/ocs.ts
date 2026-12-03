import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { OCSMetaSchema } from '../components'

const t = initTRPC.create()

export const ocsRouter = t.router({
  putOcsV2PhpAppsThemingApiV1ThemeThemeIdEnable: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOcsV2PhpAppsThemingApiV1ThemeThemeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ themeId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
