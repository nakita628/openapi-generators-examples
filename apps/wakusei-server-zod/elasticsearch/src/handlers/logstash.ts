import { os } from '@orpc/server'
import * as z from 'zod'
import {
  LogstashTypesPipelineMetadataSchema,
  LogstashTypesPipelineSchema,
  LogstashTypesPipelineSettingsSchema,
  TypesDateTimeSchema,
  TypesIdSchema,
  TypesIdsSchema,
} from '../components'

export const getLogstashPipelineId = os
  .route({
    method: 'GET',
    path: '/_logstash/pipeline/{id}',
    tags: ['logstash'],
    summary: 'Get Logstash pipelines',
    description:
      'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
  })
  .input(z.object({ id: TypesIdsSchema }))
  .output(z.record(z.string(), LogstashTypesPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putLogstashPipelineId = os
  .route({
    method: 'PUT',
    path: '/_logstash/pipeline/{id}',
    tags: ['logstash'],
    summary: 'Create or update a Logstash pipeline',
    description:
      'Create a pipeline that is used for Logstash Central Management.\nIf the specified pipeline exists, it is replaced.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteLogstashPipelineId = os
  .route({
    method: 'DELETE',
    path: '/_logstash/pipeline/{id}',
    tags: ['logstash'],
    summary: 'Delete a Logstash pipeline',
    description:
      'Delete a pipeline that is used for Logstash Central Management.\nIf the request succeeds, you receive an empty response with an appropriate status code.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
  })
  .input(z.object({ id: TypesIdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getLogstashPipeline = os
  .route({
    method: 'GET',
    path: '/_logstash/pipeline',
    tags: ['logstash'],
    summary: 'Get Logstash pipelines',
    description:
      'Get pipelines that are used for Logstash Central Management.\n\n## Required authorization\n\n* Cluster privileges: `manage_logstash_pipelines`\n',
  })
  .output(z.record(z.string(), LogstashTypesPipelineSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
