import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ id: TypesIdsSchema }))
    .output(z.record(z.string(), LogstashTypesPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogstashPipelineId: t.procedure
    .input(
      z.object({
        id: TypesIdSchema,
        description: z
          .string()
          .meta({
            description:
              'A description of the pipeline.\nThis description is not used by Elasticsearch or Logstash.',
          }),
        last_modified: TypesDateTimeSchema.meta({
          description:
            "The date the pipeline was last updated.\nIt must be in the `yyyy-MM-dd'T'HH:mm:ss.SSSZZ` strict_date_time format.",
        }),
        pipeline: z
          .string()
          .meta({
            description: 'The configuration for the pipeline.',
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/logstash/configuration-file-structure',
            },
          }),
        pipeline_metadata: LogstashTypesPipelineMetadataSchema.meta({
          description:
            'Optional metadata about the pipeline, which can have any contents.\nThis metadata is not generated or used by Elasticsearch or Logstash.',
        }),
        pipeline_settings: LogstashTypesPipelineSettingsSchema.meta({
          description: 'Settings for the pipeline.\nIt supports only flat keys in dot notation.',
          externalDocs: {
            url: 'https://www.elastic.co/docs/reference/logstash/logstash-settings-file',
          },
        }),
        username: z.string().meta({ description: 'The user who last updated the pipeline.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogstashPipelineId: t.procedure.input(z.object({ id: TypesIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogstashPipeline: t.procedure
    .output(z.record(z.string(), LogstashTypesPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
