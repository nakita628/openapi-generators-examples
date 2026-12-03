import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  EmptySchema,
  JobConfigSchema,
  JobSchema,
  JobTemplateSchema,
  ListJobTemplatesResponseSchema,
  ListJobsResponseSchema,
  StatusSchema,
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Returns the job template data.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    )
    .output(JobTemplateSchema),
  deleteV1Name: oc
    .route({
      method: 'DELETE',
      path: '/v1/{name}',
      tags: ['projects'],
      description: 'Deletes a job template.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        name: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        allowMissing: z.stringbool().exactOptional(),
      }),
    )
    .output(EmptySchema),
  getV1ParentJobTemplates: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobTemplates',
      tags: ['projects'],
      description: 'Lists job templates in the specified region.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobTemplatesResponseSchema),
  postV1ParentJobTemplates: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/jobTemplates',
      tags: ['projects'],
      description: 'Creates a job template in the specified region.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        jobTemplateId: z.string().exactOptional(),
        config: JobConfigSchema.exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The labels associated with this job template. You can use these to organize and group your job templates.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the job template. Format: `projects/{project_number}/locations/{location}/jobTemplates/{job_template}`',
          })
          .exactOptional(),
      }),
    )
    .output(JobTemplateSchema),
  getV1ParentJobs: oc
    .route({
      method: 'GET',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description: 'Lists jobs in the specified region.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        filter: z.string().exactOptional(),
        orderBy: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    )
    .output(ListJobsResponseSchema),
  postV1ParentJobs: oc
    .route({
      method: 'POST',
      path: '/v1/{parent}/jobs',
      tags: ['projects'],
      description: 'Creates a job in the specified region.',
      successDescription: 'Successful response',
    })
    .input(
      z.object({
        parent: z.string(),
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        config: JobConfigSchema.exactOptional(),
        createTime: z
          .string()
          .meta({ description: 'Output only. The time the job was created.', readOnly: true })
          .exactOptional(),
        endTime: z
          .string()
          .meta({ description: 'Output only. The time the transcoding finished.', readOnly: true })
          .exactOptional(),
        error: StatusSchema.exactOptional(),
        inputUri: z
          .string()
          .meta({
            description:
              'Input only. Specify the `input_uri` to populate empty `uri` fields in each element of `Job.config.inputs` or `JobTemplate.config.inputs` when using template. URI of the media. Input files must be at least 5 seconds in duration and stored in Cloud Storage (for example, `gs://bucket/inputs/file.mp4`). See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
          })
          .exactOptional(),
        labels: z
          .record(z.string(), z.string())
          .meta({
            description:
              'The labels associated with this job. You can use these to organize and group your jobs.',
          })
          .exactOptional(),
        mode: z
          .enum([
            'PROCESSING_MODE_UNSPECIFIED',
            'PROCESSING_MODE_INTERACTIVE',
            'PROCESSING_MODE_BATCH',
          ])
          .meta({
            description:
              'The processing mode of the job. The default is `PROCESSING_MODE_INTERACTIVE`.',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({
            description:
              'The resource name of the job. Format: `projects/{project_number}/locations/{location}/jobs/{job}`',
          })
          .exactOptional(),
        outputUri: z
          .string()
          .meta({
            description:
              'Input only. Specify the `output_uri` to populate an empty `Job.config.output.uri` or `JobTemplate.config.output.uri` when using template. URI for the output file(s). For example, `gs://my-bucket/outputs/`. See [Supported input and output formats](https://cloud.google.com/transcoder/docs/concepts/supported-input-and-output-formats).',
          })
          .exactOptional(),
        startTime: z
          .string()
          .meta({ description: 'Output only. The time the transcoding started.', readOnly: true })
          .exactOptional(),
        state: z
          .enum(['PROCESSING_STATE_UNSPECIFIED', 'PENDING', 'RUNNING', 'SUCCEEDED', 'FAILED'])
          .meta({ description: 'Output only. The current state of the job.', readOnly: true })
          .exactOptional(),
        templateId: z
          .string()
          .meta({
            description:
              'Input only. Specify the `template_id` to use for populating `Job.config`. The default is `preset/web-hd`, which is the only supported preset. User defined JobTemplate: `{job_template_id}`',
          })
          .exactOptional(),
        ttlAfterCompletionDays: z
          .int32()
          .meta({
            description:
              'Job time to live value in days, which will be effective after job completion. Job should be deleted automatically after the given TTL. Enter a value between 1 and 90. The default is 30.',
          })
          .exactOptional(),
      }),
    )
    .output(JobSchema),
}
