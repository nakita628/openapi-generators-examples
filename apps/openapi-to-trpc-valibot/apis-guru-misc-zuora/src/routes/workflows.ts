import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LinkageSchema, PutTasksRequestSchema, TaskSchema, WorkflowSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      v.object({
        callout_trigger: v.optional(v.boolean()),
        interval: v.optional(v.string()),
        name: v.optional(v.string()),
        ondemand_trigger: v.optional(v.boolean()),
        scheduled_trigger: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_length: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsImport: t.procedure
    .input(
      v.partial(
        v.object({
          linkages: v.array(LinkageSchema),
          tasks: v.array(TaskSchema),
          workflow: WorkflowSchema,
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsMetricsJson: t.procedure
    .input(
      v.object({
        startDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        endDate: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
        metrics: v.string(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsTasks: t.procedure
    .input(
      v.object({
        id: v.optional(v.string()),
        name: v.optional(v.string()),
        instance: v.optional(v.boolean()),
        action_type: v.optional(v.string()),
        object: v.optional(v.string()),
        object_id: v.optional(v.string()),
        call_type: v.optional(v.string()),
        workflow_id: v.optional(v.string()),
        tags: v.optional(v.string()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        page_length: v.optional(v.pipe(v.number(), v.integer()), 20),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkflowsTasksBatchUpdate: t.procedure.input(PutTasksRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkflowsTasksTaskId: t.procedure.input(v.object({ task_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsTasksTaskIdRerun: t.procedure
    .input(v.object({ task_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure.input(v.object({ workflow_id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        workflow_id: v.string(),
        callout_trigger: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the workflow will run upon an API callout. This field must be `true` for integrating with the Configurable Payment Retry feature or the Collections Window feature in Collect.\n',
            ),
          ),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('The description of the workflow defintion\n')),
        ),
        interval: v.optional(
          v.pipe(
            v.string(),
            v.description('The cron expression for workflows with scheduled_trigger as `true`\n'),
          ),
        ),
        name: v.optional(
          v.pipe(v.string(), v.description('The name of the workflow definition\n')),
        ),
        ondemand_trigger: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, the workflow will run when manually initiated.\n'),
          ),
        ),
        priority: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be `High`, `Medium`, or `Low`. Higher-priority workflows take precedence over lower-priority workflows. When a workflow of higher priority is initiated, it will be placed ahead of lower-priority workflows that are running. Depending on the available resources, lower-priority workflows may be paused until resources are released.\n',
            ),
          ),
        ),
        scheduled_trigger: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If true, the workflow will run based on the configured schedule with the interval field.\n',
            ),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Can be `Active` or `Inactive`. Active workfow definitions run like normal. Inactive workflow definitions cannot be run.\n',
            ),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The timezone that corresponds with the cron expression in the interval field. See the [list of accepted timezone values](https://docs.google.com/spreadsheets/d/1skhepi-q5l9LyaMUPZjU_V9gzTphNMqNyV6ST5mygEo/edit?usp=sharing).\n',
            ),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExport: t.procedure
    .input(v.object({ workflow_id: v.pipe(v.number(), v.integer()) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdRun: t.procedure
    .input(
      v.object({
        workflow_id: v.pipe(v.number(), v.integer()),
        body: v.pipe(
          v.object({}),
          v.metadata({
            examples: [
              {
                accountId: '4028905f5a87c0ff015a87d25ae90025',
                paymentId: '4028905f5a87c0ff015a889ddfb800c0',
              },
            ],
          }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
