import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GrafanaDashboardResponseSchema,
  GrafanaFoldersResponseSchema,
  GrafanaStatusResponseSchema,
} from '../components'

const t = initTRPC.create()

export const integrationsRouter = t.router({
  getIntegrationsGrafanaStatus: t.procedure
    .output(Schema.toStandardSchemaV1(GrafanaStatusResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsGrafanaFolders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GrafanaFoldersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIntegrationsGrafanaDashboardsUid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uid: Schema.String })))
    .output(Schema.toStandardSchemaV1(GrafanaDashboardResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
