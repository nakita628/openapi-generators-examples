import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  LogstashTypesPipelineMetadataSchema,
  LogstashTypesPipelineSchema,
  LogstashTypesPipelineSettingsSchema,
  TypesDateTimeSchema,
  TypesIdSchema,
  TypesIdsSchema,
} from '../components'

const t = initTRPC.create()

export const logstashRouter = t.router({
  getLogstashPipelineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdsSchema })))
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, LogstashTypesPipelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogstashPipelineId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: TypesIdSchema,
          description: Schema.String.annotate({
            description:
              'A description of the pipeline.\nThis description is not used by Elasticsearch or Logstash.',
          }),
          last_modified: TypesDateTimeSchema.annotate({
            description:
              "The date the pipeline was last updated.\nIt must be in the `yyyy-MM-dd'T'HH:mm:ss.SSSZZ` strict_date_time format.",
          }),
          pipeline: Schema.String.annotate({
            description: 'The configuration for the pipeline.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/logstash/configuration-file-structure',
            },
          }),
          pipeline_metadata: LogstashTypesPipelineMetadataSchema.annotate({
            description:
              'Optional metadata about the pipeline, which can have any contents.\nThis metadata is not generated or used by Elasticsearch or Logstash.',
          }),
          pipeline_settings: LogstashTypesPipelineSettingsSchema.annotate({
            description: 'Settings for the pipeline.\nIt supports only flat keys in dot notation.',
            jsonSchemaExternalDocs: {
              url: 'https://www.elastic.co/docs/reference/logstash/logstash-settings-file',
            },
          }),
          username: Schema.String.annotate({
            description: 'The user who last updated the pipeline.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogstashPipelineId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: TypesIdSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLogstashPipeline: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Record(Schema.String, LogstashTypesPipelineSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
