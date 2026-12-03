import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActivityLogEntryQueryResultSchema,
  ActivityLogSortBySchema,
  BrandingOptionsDtoSchema,
  EndPointInfoSchema,
  LogFileSchema,
  LogLevelSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SortOrderSchema,
  SystemInfoSchema,
  SystemStorageDtoSchema,
} from '../components'

const t = initTRPC.create()

export const SystemRouter = t.router({
  getSystemActivityLogEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          minDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          maxDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          hasUserId: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          overview: Schema.optionalKey(Schema.String),
          shortOverview: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(Schema.String),
          itemId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          username: Schema.optionalKey(Schema.String),
          severity: Schema.optionalKey(LogLevelSchema),
          sortBy: Schema.optionalKey(Schema.Array(ActivityLogSortBySchema)),
          sortOrder: Schema.optionalKey(Schema.Array(SortOrderSchema)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityLogEntryQueryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(ServerConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConfiguration: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        ServerConfigurationSchema.annotate({ description: 'Represents the server configuration.' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigurationKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })))
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConfigurationKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String, body: Schema.Unknown })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConfigurationBranding: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        BrandingOptionsDtoSchema.annotate({
          description:
            'The branding options DTO for API use.\nThis DTO excludes SplashscreenLocation to prevent it from being updated via API.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigurationMetadataOptionsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemEndpoint: t.procedure.output(Schema.toStandardSchemaV1(EndPointInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemInfo: t.procedure.output(Schema.toStandardSchemaV1(SystemInfoSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSystemInfoPublic: t.procedure
    .output(Schema.toStandardSchemaV1(PublicSystemInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemInfoStorage: t.procedure
    .output(Schema.toStandardSchemaV1(SystemStorageDtoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemLogsLog: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemPing: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemPing: t.procedure.output(Schema.toStandardSchemaV1(Schema.String)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemRestart: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postSystemShutdown: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
