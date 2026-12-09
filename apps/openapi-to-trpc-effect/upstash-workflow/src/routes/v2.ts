import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BulkActionSchema,
  DLQBulkActionCreatedSchema,
  DLQMultipleWorkflowResponseSchema,
  FlowControlKeySchema,
  NotifyResponseSchema,
  SigningKeysSchema,
  WaiterSchema,
  WorkflowDLQMessageSchema,
  WorkflowRunSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  postV2TriggerWorkflowUrl: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflowUrl: Schema.String, body: Schema.Struct({}) }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the triggered workflow run.' }),
          ),
          workflowCreatedAt: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The timestamp when the workflow run was created.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchTrigger: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            destination: Schema.String.annotate({
              description: 'The URL of the workflow to trigger.',
            }),
            body: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The raw request payload passed to the workflow endpoint as is. You can access it via request payload parameter on the context object.',
              }),
            ),
            headers: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description:
                  'HTTP headers to forward to the workflow. You can pass any headers supported in the single trigger API.',
              }),
            ),
          }),
        ),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            workflowRunId: Schema.optionalKey(
              Schema.String.annotate({ description: 'The ID of the triggered workflow run.' }),
            ),
            workflowCreatedAt: Schema.optionalKey(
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
                )
                .annotate({
                  description:
                    'The unix timestamp in milliseconds when the workflow run was created.',
                }),
            ),
            deduplicated: Schema.optionalKey(
              Schema.Boolean.annotate({
                description:
                  'Whether the workflow run was deduplicated (i.e. a run with the same ID already existed and a new one was not created).',
              }),
            ),
          }),
        ),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRunsWorkflowRunId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflowRunId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsRuns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunIds: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowUrlExactMatch: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
          fromDate: Schema.optionalKey(Schema.Number),
          toDate: Schema.optionalKey(Schema.Number),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          host: Schema.optionalKey(Schema.Array(Schema.String)),
          path: Schema.optionalKey(Schema.Array(Schema.String)),
          async: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cancelled: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'When cancelling by `workflowRunIds`, the number of workflow runs cancelled.\n\nFor filter-based cancels, the number of in-progress workflow runs that matched the filters when the request was accepted.\n',
            }),
          ),
          actionId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the bulk action. Only returned for filter-based cancels with `async=true`.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2MessagesMessageIdRetry: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ messageId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(100))),
          state: Schema.optionalKey(Schema.Literals(['IN_PROGRESS', 'FINISHED'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bulkActions: Schema.optionalKey(Schema.Array(BulkActionSchema)),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A cursor which you can use in subsequent requests to paginate through all bulk actions.\nIf no cursor is returned, you have reached the end of the bulk actions.\n',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsBulkActionsActionId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String })))
    .output(Schema.toStandardSchemaV1(BulkActionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          workflowUrl: Schema.optionalKey(Schema.String),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          workflowRuns: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000)).pipe(
            Schema.withDecodingDefault(Effect.succeed(1000)),
          ),
          trimBody: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(-1)),
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.String),
          callerIp: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pagination cursor for the next page. Empty if no more results.',
            }),
          ),
          runs: Schema.optionalKey(
            Schema.Array(WorkflowRunSchema).annotate({
              description: 'Array of complete workflow runs with all steps and metadata.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100)).pipe(
            Schema.withDecodingDefault(Effect.succeed(100)),
          ),
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pagination cursor for the next page. Empty if no more results.',
            }),
          ),
          messages: Schema.optionalKey(
            Schema.Array(WorkflowDLQMessageSchema).annotate({
              description: 'Array of failed workflow messages.',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlq: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted: Schema.optionalKey(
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
              )
              .annotate({ description: 'The number of workflow runs that were deleted.' }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pagination cursor for the next batch, when more results remain.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartBulk: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DLQBulkActionCreatedSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqMulti: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deleted: Schema.Union([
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
            .annotate({ description: 'Number of DLQ entries deleted.' }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WorkflowsDlqDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(Schema.toStandardSchemaV1(WorkflowDLQMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeMulti: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DLQMultipleWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResumeDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the resumed workflow run (a new ID is generated for the resumed run).',
            }),
          ),
          workflowCreatedAt: Schema.optionalKey(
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
              )
              .annotate({
                description:
                  'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqResume: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRuns: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                workflowRunId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The ID of the resumed workflow run (a new ID is generated for each resumed run).',
                  }),
                ),
                workflowCreatedAt: Schema.optionalKey(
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
                    )
                    .annotate({
                      description:
                        'The timestamp when the resumed workflow run was created (Unix timestamp in milliseconds).',
                    }),
                ),
              }),
            ).annotate({ description: 'Array of resumed workflow runs.' }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartMulti: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dlqIds: Schema.optionalKey(Schema.Array(Schema.String).check(Schema.isMinLength(1))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DLQMultipleWorkflowResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestartDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the restarted workflow run (a new ID is generated for the restarted run).',
            }),
          ),
          workflowCreatedAt: Schema.optionalKey(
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
              )
              .annotate({
                description:
                  'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqRestart: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fromDate: Schema.optionalKey(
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
          ),
          toDate: Schema.optionalKey(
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
          ),
          workflowUrl: Schema.optionalKey(Schema.Array(Schema.String)),
          workflowRunId: Schema.optionalKey(Schema.String),
          workflowCreatedAt: Schema.optionalKey(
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
          ),
          label: Schema.optionalKey(Schema.Array(Schema.String)),
          failureFunctionState: Schema.optionalKey(Schema.Array(Schema.String)),
          callerIp: Schema.optionalKey(Schema.Array(Schema.String)),
          flowControlKey: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRuns: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                workflowRunId: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The ID of the restarted workflow run (a new ID is generated for each restarted run).',
                  }),
                ),
                workflowCreatedAt: Schema.optionalKey(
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
                    )
                    .annotate({
                      description:
                        'The timestamp when the restarted workflow run was created (Unix timestamp in milliseconds).',
                    }),
                ),
              }),
            ).annotate({ description: 'Array of restarted workflow runs.' }),
          ),
          cursor: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Pagination cursor to use in subsequent requests. If empty, all matching workflows have been processed.',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunId: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the workflow run.' }),
          ),
          workflowCreatedAt: Schema.optionalKey(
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
              )
              .annotate({
                description:
                  'The timestamp when the workflow run was created (Unix timestamp in milliseconds).',
              }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2WorkflowsDlqCallbackDlqId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ dlqId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControl: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(FlowControlKeySchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FlowControlFlowControlKey: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlowControlKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPause: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResume: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowControlKey: Schema.String,
          parallelism: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          rate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyUnpin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowControlKey: Schema.String,
          parallelism: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          rate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2FlowControlFlowControlKeyResetRate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2GlobalParallelism: t.procedure
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parallelismMax: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The configured maximum global parallelism',
            }),
          ),
          parallelismCount: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The current number of messages running globally in parallel',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Keys: t.procedure.output(Schema.toStandardSchemaV1(SigningKeysSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2KeysRotate: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ flowControlKey: Schema.String })))
    .output(Schema.toStandardSchemaV1(FlowControlKeySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2KeysRotate: t.procedure
    .output(Schema.toStandardSchemaV1(SigningKeysSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NotifyEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String, body: Schema.Struct({}) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(NotifyResponseSchema).annotate({
          description: 'Array of notification results, one for each notified waiter.',
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2NotifyWorkflowRunIdEventId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflowRunId: Schema.String,
          eventId: Schema.String,
          body: Schema.Struct({}),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(NotifyResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2WaitersEventId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ eventId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(WaiterSchema).annotate({
          description: 'Array of waiters currently listening for this event.',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
