import { initTRPC, TRPCError } from '@trpc/server'
import { Schema, SchemaTransformation } from 'effect'
import {
  CreateDataExportsRequestSchema,
  DataExportSchema,
  WorkflowExportSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  postExportReportingDataEnqueue: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dataset_id: Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
          attribute_ids: Schema.Array(Schema.String).annotate({
            description:
              'List of attribute identifiers to include in the export. Requires qualified_id format (e.g., "people.Brand", "standard.conversation_id"). Use the qualified_id returned from the get_datasets response.',
            jsonSchemaExamples: [['standard.conversation_id', 'timestamp.conversation_started_at']],
          }),
          start_time: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                "Start of the export period, as a Unix timestamp in seconds. Must be within your workspace's reporting data retention period, which is 2 years by default (3 years for workspaces with extended retention).",
              jsonSchemaExamples: [1788220800],
            }),
          end_time: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            )
            .annotate({
              description:
                'End of the export period, as a Unix timestamp in seconds. Must not be earlier than start_time and must also be within the retention period.',
              jsonSchemaExamples: [1788307200],
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_identifier: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['job1'] }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The status of the job. A newly enqueued job is `pending`.',
              jsonSchemaExamples: ['pending'],
            }),
          ),
          download_url: Schema.optionalKey(
            Schema.String.annotate({ description: 'Empty until the job is complete.' }),
          ),
          download_expires_at: Schema.optionalKey(
            Schema.String.annotate({ description: 'Empty until the job is complete.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataJobIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_identifier: Schema.optionalKey(
            Schema.String.annotate({ description: 'Unique identifier of the job.' }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['pending', 'complete', 'failed']).annotate({
              description: 'The status of the job.',
            }),
          ),
          download_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL to download the export from. Empty until the job is complete.',
            }),
          ),
          download_expires_at: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.BigInt,
                Schema.Number.check(Schema.isInt()),
                Schema.String.check(Schema.isPattern(/^-?\d+$/)),
              ])
                .pipe(
                  Schema.decodeTo(
                    Schema.BigInt,
                    SchemaTransformation.transform({
                      decode: (input) => BigInt(input),
                      encode: (output) => output,
                    }),
                  ),
                )
                .check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 0, {
                  expected: 'a string of at most 0 characters',
                }),
              ),
            ]).annotate({
              description:
                'The time after which the export can no longer be downloaded, as a Unix timestamp in seconds. Empty string until the job is complete.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportReportingDataGetDatasets: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['conversation'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Conversation'] }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['Conversation-level details: status, channel, assignee.'],
                  }),
                ),
                default_time_attribute_id: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: ['conversation.conversation_created_at'],
                  }),
                ),
                attributes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'The simple attribute identifier. Note that this may be ambiguous if the same name exists across different attribute types. Use qualified_id when calling the enqueue endpoint.',
                          jsonSchemaExamples: ['conversation_id'],
                        }),
                      ),
                      qualified_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'A namespaced identifier that uniquely identifies the attribute across all types. Format is "prefix.name" (e.g., "people.Brand", "conversation.Brand"). Required when calling the enqueue endpoint.',
                          jsonSchemaExamples: ['standard.conversation_id'],
                        }),
                      ),
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Conversation ID'] }),
                      ),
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
    .input(Schema.toStandardSchemaV1(CreateDataExportsRequestSchema))
    .output(Schema.toStandardSchemaV1(DataExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportContentDataJobIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(DataExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postExportCancelJobIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ job_identifier: Schema.String })))
    .output(Schema.toStandardSchemaV1(DataExportSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportWorkflowsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['12345'] }) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WorkflowExportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
