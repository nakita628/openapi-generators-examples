import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ id: TypesIdsSchema }))
    .output(v.record(v.string(), LogstashTypesPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLogstashPipelineId: t.procedure
    .input(
      v.object({
        id: TypesIdSchema,
        description: v.pipe(
          v.string(),
          v.description(
            'A description of the pipeline.\nThis description is not used by Elasticsearch or Logstash.',
          ),
        ),
        last_modified: v.pipe(
          TypesDateTimeSchema,
          v.description(
            "The date the pipeline was last updated.\nIt must be in the `yyyy-MM-dd'T'HH:mm:ss.SSSZZ` strict_date_time format.",
          ),
        ),
        pipeline: v.pipe(
          v.string(),
          v.description('The configuration for the pipeline.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/logstash/configuration-file-structure',
            },
          }),
        ),
        pipeline_metadata: v.pipe(
          LogstashTypesPipelineMetadataSchema,
          v.description(
            'Optional metadata about the pipeline, which can have any contents.\nThis metadata is not generated or used by Elasticsearch or Logstash.',
          ),
        ),
        pipeline_settings: v.pipe(
          LogstashTypesPipelineSettingsSchema,
          v.description('Settings for the pipeline.\nIt supports only flat keys in dot notation.'),
          v.metadata({
            externalDocs: {
              url: 'https://www.elastic.co/docs/reference/logstash/logstash-settings-file',
            },
          }),
        ),
        username: v.pipe(v.string(), v.description('The user who last updated the pipeline.')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLogstashPipelineId: t.procedure.input(v.object({ id: TypesIdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getLogstashPipeline: t.procedure
    .output(v.record(v.string(), LogstashTypesPipelineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
