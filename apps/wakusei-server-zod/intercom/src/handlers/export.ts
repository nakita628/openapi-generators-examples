import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  WorkflowExportSchema,
} from '../components'

export const postExportReportingDataEnqueue = os
  .route({
    method: 'POST',
    path: '/export/reporting_data/enqueue',
    tags: ['Reporting Data Export'],
    summary: 'Enqueue a new reporting data export job',
    description:
      'For the conversation dataset, from API version 2.16 this export returns all conversations, including those that never received a user reply. Earlier versions return only conversations that received at least one user reply. Other datasets are unaffected.\n\nRequires the `export_reporting_data` OAuth scope.\n',
    successDescription: 'Job enqueued successfully',
  })
  .input(
    z.object({
      dataset_id: z.string().meta({ examples: ['conversation'] }),
      attribute_ids: z
        .array(z.string())
        .meta({
          description:
            'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
          examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
        }),
      start_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          examples: [1788220800],
        }),
      end_time: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({
          description:
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          examples: [1788307200],
        }),
    }),
  )
  .output(
    z.object({
      job_identifier: z
        .string()
        .meta({ examples: ['job1'] })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description: 'The status of the job. A newly enqueued job is `pending`.',
          examples: ['pending'],
        })
        .exactOptional(),
      download_url: z
        .string()
        .meta({ description: 'Empty until the job is complete.' })
        .exactOptional(),
      download_expires_at: z
        .string()
        .meta({ description: 'Empty until the job is complete.' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportReportingDataJobIdentifier = os
  .route({
    method: 'GET',
    path: '/export/reporting_data/{job_identifier}',
    tags: ['Reporting Data Export'],
    summary: 'Get export job status',
    description: 'Requires the `export_reporting_data` OAuth scope.',
    successDescription: 'Job status returned successfully',
  })
  .input(z.object({ job_identifier: z.string() }))
  .output(
    z.object({
      job_identifier: z
        .string()
        .meta({ description: 'Unique identifier of the job.' })
        .exactOptional(),
      status: z
        .enum(['pending', 'complete', 'failed'])
        .meta({ description: 'The status of the job.' })
        .exactOptional(),
      download_url: z
        .string()
        .meta({
          description: 'The URL to download the export from. Empty until the job is complete.',
        })
        .exactOptional(),
      download_expires_at: z
        .xor([
          z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64()),
          z.string().max(0),
        ])
        .meta({
          description:
            'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
        })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportReportingDataGetDatasets = os
  .route({
    method: 'GET',
    path: '/export/reporting_data/get_datasets',
    tags: ['Reporting Data Export'],
    summary: 'List available datasets and attributes',
    description: 'Requires the `export_reporting_data` or `read_reporting_datasets` OAuth scope.',
    successDescription: 'List of datasets',
  })
  .output(
    z.object({
      type: z
        .string()
        .meta({ examples: ['list'] })
        .exactOptional(),
      data: z
        .array(
          z.object({
            id: z
              .string()
              .meta({ examples: ['conversation'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Conversation'] })
              .exactOptional(),
            description: z
              .string()
              .meta({ examples: ['Conversation-level details: status, channel, assignee.'] })
              .exactOptional(),
            default_time_attribute_id: z
              .string()
              .meta({ examples: ['conversation.conversation_created_at'] })
              .exactOptional(),
            attributes: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description:
                        'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                      examples: ['conversation_id'],
                    })
                    .exactOptional(),
                  qualified_id: z
                    .string()
                    .meta({
                      description:
                        'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                      examples: ['standard.conversation_id'],
                    })
                    .exactOptional(),
                  name: z
                    .string()
                    .meta({ examples: ['Conversation ID'] })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportContentData = os
  .route({
    method: 'POST',
    path: '/export/content/data',
    tags: ['Data Export'],
    summary: 'Create content data export',
    description:
      'To create your export job, you need to send a `POST` request to the export endpoint `https://api.intercom.io/export/content/data`.\n\nThis endpoint exports **message delivery and engagement data** for outbound content (Emails, Posts, Custom Bots, Surveys, Tours, Series, and more). The exported data includes who received each message, when they received it, and how they engaged with it (opens, clicks, replies, completions, dismissals, unsubscribes, and bounces). It does not export raw message or conversation content.\n\nThe only parameters you need to provide are the range of dates that you want exported. The range cannot be longer than 90 days.\n\n>🚧 Limit of two active jobs\n>\n> You can only have two active jobs per workspace. You will receive a HTTP status code of 429 with the message Exceeded rate limit of 2 pending content data export jobs if you attempt to create a third concurrent job.\n\n>❗️ Updated_at not included\n>\n> It should be noted that the timeframe only includes messages sent during the time period and not messages that were only updated during this period. For example, if a message was updated yesterday but sent two days ago, you would need to set the created_at_after date before the message was sent to include that in your retrieval job.\n\n>📘 Date ranges are inclusive\n>\n> Requesting data for 2018-06-01 until 2018-06-30 will get all data for those days including those specified - e.g. 2018-06-01 00:00:00 until 2018-06-30 23:59:99.\n\nRequires the `export_content_data` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(CreateDataExportsRequestSchema)
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportContentDataJobIdentifier = os
  .route({
    method: 'GET',
    path: '/export/content/data/{job_identifier}',
    tags: ['Data Export'],
    summary: 'Show content data export',
    description:
      'You can view the status of your job by sending a `GET` request to the URL\n`https://api.intercom.io/export/content/data/{job_identifier}` - the `{job_identifier}` is the value returned in the response when you first created the export job. More on it can be seen in the Export Job Model.\n\n> 🚧 Jobs expire after one week\n> All jobs that have completed processing (and are thus available to download from the provided URL) will have an expiry limit of one week from when the export job was created. After this, the data will no longer be available.\n\nA job that failed is returned with a `504` status code and a `status` of `failed`. A job left in progress for more than a day is marked failed when you poll it.\n\nRequires the `export_content_data` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(z.object({ job_identifier: z.string() }))
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postExportCancelJobIdentifier = os
  .route({
    method: 'POST',
    path: '/export/cancel/{job_identifier}',
    tags: ['Data Export'],
    summary: 'Cancel content data export',
    description:
      'You can cancel your job. A job that has already reached a terminal state is returned unchanged.\n\nRequires the `export_content_data` OAuth scope.\n',
    successDescription: 'successful',
  })
  .input(z.object({ job_identifier: z.string() }))
  .output(DataExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getExportWorkflowsId = os
  .route({
    method: 'GET',
    path: '/export/workflows/{id}',
    tags: ['Workflows'],
    summary: 'Export a workflow',
    description:
      "Export a workflow configuration by its ID. This endpoint returns the complete workflow definition including its steps, targeting rules, and attributes.\n\nThe `id` in the path is the workflow's ruleset ID, the number at the end of the workflow's URL in Intercom (`https://app.intercom.com/a/apps/<app_id>/automation/workflows/<id>`). The `workflow.id` in the response is a different ID, so don't pass it back as `id`.\n\nThis endpoint is designed for EU Data Act compliance, allowing customers to export their workflow configurations.\n",
    successDescription: 'Workflow exported successfully',
  })
  .input(z.object({ id: z.string().meta({ examples: ['12345'] }) }))
  .output(WorkflowExportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
