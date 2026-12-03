import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { LinkageSchema, PutTasksRequestSchema, TaskSchema, WorkflowSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callout_trigger: Schema.optionalKey(Schema.Boolean),
          interval: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          ondemand_trigger: Schema.optionalKey(Schema.Boolean),
          scheduled_trigger: Schema.optionalKey(Schema.Boolean),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          linkages: Schema.optionalKey(Schema.Array(LinkageSchema)),
          tasks: Schema.optionalKey(Schema.Array(TaskSchema)),
          workflow: Schema.optionalKey(WorkflowSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsMetricsJson: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          startDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metrics: Schema.String,
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          instance: Schema.optionalKey(Schema.Boolean),
          action_type: Schema.optionalKey(Schema.String),
          object: Schema.optionalKey(Schema.String),
          object_id: Schema.optionalKey(Schema.String),
          call_type: Schema.optionalKey(Schema.String),
          workflow_id: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(Schema.String),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          page_length: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(20)),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkflowsTasksBatchUpdate: t.procedure
    .input(Schema.toStandardSchemaV1(PutTasksRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsTasksTaskId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsTasksTaskIdRerun: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ task_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.String,
          callout_trigger: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the workflow will run upon an API callout. This field must be `true` for integrating with the Configurable Payment Retry feature or the Collections Window feature in Collect.\n',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({ description: 'The description of the workflow defintion\n' }),
          ),
          interval: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The cron expression for workflows with scheduled_trigger as `true`\n',
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the workflow definition\n' }),
          ),
          ondemand_trigger: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, the workflow will run when manually initiated.\n',
            }),
          ),
          priority: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be `High`, `Medium`, or `Low`. Higher-priority workflows take precedence over lower-priority workflows. When a workflow of higher priority is initiated, it will be placed ahead of lower-priority workflows that are running. Depending on the available resources, lower-priority workflows may be paused until resources are released.\n',
            }),
          ),
          scheduled_trigger: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, the workflow will run based on the configured schedule with the interval field.\n',
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Can be `Active` or `Inactive`. Active workfow definitions run like normal. Inactive workflow definitions cannot be run.\n',
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The timezone that corresponds with the cron expression in the interval field. See the [list of accepted timezone values](https://docs.google.com/spreadsheets/d/1skhepi-q5l9LyaMUPZjU_V9gzTphNMqNyV6ST5mygEo/edit?usp=sharing).\n',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ workflow_id: Schema.Number.check(Schema.isInt()) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdRun: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow_id: Schema.Number.check(Schema.isInt()),
          body: Schema.Struct({}).annotate({
            jsonSchemaExamples: [
              {
                accountId: '4028905f5a87c0ff015a87d25ae90025',
                paymentId: '4028905f5a87c0ff015a889ddfb800c0',
              },
            ],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
