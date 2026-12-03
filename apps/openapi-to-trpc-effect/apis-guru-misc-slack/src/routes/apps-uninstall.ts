import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DefsOkTrueSchema } from '../components'

const t = initTRPC.create()

export const appsUninstallRouter = t.router({
  getAppsUninstall: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          token: Schema.optionalKey(Schema.String),
          client_id: Schema.optionalKey(Schema.String),
          client_secret: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ ok: DefsOkTrueSchema }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ])
          .check(
            Schema.makeFilter((input) => Object.keys(input).every((key) => ['ok'].includes(key))),
          )
          .annotate({ description: 'Schema for successful response from apps.uninstall method' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
