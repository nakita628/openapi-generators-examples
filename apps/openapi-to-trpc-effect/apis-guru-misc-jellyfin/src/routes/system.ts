import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ActivityLogEntryQueryResultSchema,
  EndPointInfoSchema,
  LogFileSchema,
  MediaEncoderPathDtoSchema,
  MetadataOptionsSchema,
  PublicSystemInfoSchema,
  ServerConfigurationSchema,
  SystemInfoSchema,
  WakeOnLanInfoSchema,
} from '../components'

const t = initTRPC.create()

export const SystemRouter = t.router({
  getSystemActivityLogEntries: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startIndex: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description:
                'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
              description: 'Optional. The maximum number of records to return.',
            }),
          ),
          minDate: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Optional. The minimum date. Format = ISO.' }),
          ),
          hasUserId: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Optional. Filter log entries if it has user id, or not.',
            }),
          ),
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
    .input(Schema.toStandardSchemaV1(ServerConfigurationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigurationMetadataOptionsDefault: t.procedure
    .output(Schema.toStandardSchemaV1(MetadataOptionsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemConfigurationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ description: 'Configuration key.' }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.instanceOf(File)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemConfigurationKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: Schema.String.annotate({ description: 'Configuration key.' }) }),
      ),
    )
    .mutation(() => {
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
  getSystemLogs: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(LogFileSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSystemLogsLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({ description: 'The name of the log file to get.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSystemMediaEncoderPath: t.procedure
    .input(Schema.toStandardSchemaV1(MediaEncoderPathDtoSchema))
    .mutation(() => {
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
  getSystemWakeOnLanInfo: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(WakeOnLanInfoSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
