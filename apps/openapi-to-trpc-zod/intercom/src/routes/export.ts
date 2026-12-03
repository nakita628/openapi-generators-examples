import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  WorkflowExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportReportingDataEnqueue: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataJobIdentifier: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataGetDatasets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportContentData: t.procedure
    .input(CreateDataExportsRequestSchema)
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportContentDataJobIdentifier: t.procedure
    .input(z.object({ job_identifier: z.string() }))
    .output(DataExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCancelJobIdentifier: t.procedure
    .input(z.object({ job_identifier: z.string() }))
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportWorkflowsId: t.procedure
    .input(z.object({ id: z.string().meta({ examples: ['12345'] }) }))
    .output(WorkflowExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
