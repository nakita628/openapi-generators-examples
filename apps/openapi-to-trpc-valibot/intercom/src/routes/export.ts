import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  WorkflowExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportReportingDataEnqueue: t.procedure
    .input(
      v.object({
        dataset_id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
        attribute_ids: v.pipe(
          v.array(v.string()),
          v.description(
            'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
          ),
          v.metadata({
            examples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
        ),
        start_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
          ),
          v.metadata({ examples: [1788220800] }),
        ),
        end_time: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
          ),
          v.metadata({ examples: [1788307200] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          job_identifier: v.pipe(v.string(), v.metadata({ examples: ['job1'] })),
          status: v.pipe(
            v.string(),
            v.description('The status of the job. A newly enqueued job is `pending`.'),
            v.metadata({ examples: ['pending'] }),
          ),
          download_url: v.pipe(v.string(), v.description('Empty until the job is complete.')),
          download_expires_at: v.pipe(
            v.string(),
            v.description('Empty until the job is complete.'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataJobIdentifier: t.procedure
    .input(v.object({ job_identifier: v.string() }))
    .output(
      v.partial(
        v.object({
          job_identifier: v.pipe(v.string(), v.description('Unique identifier of the job.')),
          status: v.pipe(
            v.picklist(['pending', 'complete', 'failed']),
            v.description('The status of the job.'),
          ),
          download_url: v.pipe(
            v.string(),
            v.description('The URL to download the export from. Empty until the job is complete.'),
          ),
          download_expires_at: v.pipe(
            v.union([
              v.pipe(
                v.union([
                  v.bigint(),
                  v.pipe(v.number(), v.integer()),
                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                ]),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
              v.pipe(v.string(), v.maxCodePoints(0)),
            ]),
            v.description(
              'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataGetDatasets: t.procedure
    .output(
      v.partial(
        v.object({
          type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
          data: v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['conversation'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['Conversation'] })),
                description: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['Conversation-level details: status, channel, assignee.'],
                  }),
                ),
                default_time_attribute_id: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['conversation.conversation_created_at'] }),
                ),
                attributes: v.array(
                  v.partial(
                    v.object({
                      id: v.pipe(
                        v.string(),
                        v.description(
                          'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                        ),
                        v.metadata({ examples: ['conversation_id'] }),
                      ),
                      qualified_id: v.pipe(
                        v.string(),
                        v.description(
                          'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                        ),
                        v.metadata({ examples: ['standard.conversation_id'] }),
                      ),
                      name: v.pipe(v.string(), v.metadata({ examples: ['Conversation ID'] })),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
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
    .input(v.object({ job_identifier: v.string() }))
    .output(DataExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCancelJobIdentifier: t.procedure
    .input(v.object({ job_identifier: v.string() }))
    .output(DataExportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportWorkflowsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['12345'] })) }))
    .output(WorkflowExportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
