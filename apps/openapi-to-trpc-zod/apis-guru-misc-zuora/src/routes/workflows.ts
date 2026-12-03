import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LinkageSchema, PutTasksRequestSchema, TaskSchema, WorkflowSchema } from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(
      z.object({
        callout_trigger: z.boolean().exactOptional(),
        interval: z.string().exactOptional(),
        name: z.string().exactOptional(),
        ondemand_trigger: z.boolean().exactOptional(),
        scheduled_trigger: z.boolean().exactOptional(),
        page: z.int().default(1).exactOptional(),
        page_length: z.int().default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsImport: t.procedure
    .input(
      z.object({
        linkages: z.array(LinkageSchema).exactOptional(),
        tasks: z.array(TaskSchema).exactOptional(),
        workflow: WorkflowSchema.exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsMetricsJson: t.procedure
    .input(z.object({ startDate: z.iso.date(), endDate: z.iso.date(), metrics: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsTasks: t.procedure
    .input(
      z.object({
        id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        instance: z.boolean().exactOptional(),
        action_type: z.string().exactOptional(),
        object: z.string().exactOptional(),
        object_id: z.string().exactOptional(),
        call_type: z.string().exactOptional(),
        workflow_id: z.string().exactOptional(),
        tags: z.string().exactOptional(),
        page: z.int().default(1).exactOptional(),
        page_length: z.int().default(20).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkflowsTasksBatchUpdate: t.procedure.input(PutTasksRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWorkflowsTasksTaskId: t.procedure.input(z.object({ task_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsTasksTaskIdRerun: t.procedure
    .input(z.object({ task_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure.input(z.object({ workflow_id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(z.object({ workflow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        workflow_id: z.string(),
        callout_trigger: z
          .boolean()
          .meta({
            description:
              'If true, the workflow will run upon an API callout. This field must be `true` for integrating with the Configurable Payment Retry feature or the Collections Window feature in Collect.\n',
          })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The description of the workflow defintion\n' })
          .exactOptional(),
        interval: z
          .string()
          .meta({
            description: 'The cron expression for workflows with scheduled_trigger as `true`\n',
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the workflow definition\n' })
          .exactOptional(),
        ondemand_trigger: z
          .boolean()
          .meta({ description: 'If true, the workflow will run when manually initiated.\n' })
          .exactOptional(),
        priority: z
          .string()
          .meta({
            description:
              'Can be `High`, `Medium`, or `Low`. Higher-priority workflows take precedence over lower-priority workflows. When a workflow of higher priority is initiated, it will be placed ahead of lower-priority workflows that are running. Depending on the available resources, lower-priority workflows may be paused until resources are released.\n',
          })
          .exactOptional(),
        scheduled_trigger: z
          .boolean()
          .meta({
            description:
              'If true, the workflow will run based on the configured schedule with the interval field.\n',
          })
          .exactOptional(),
        status: z
          .string()
          .meta({
            description:
              'Can be `Active` or `Inactive`. Active workfow definitions run like normal. Inactive workflow definitions cannot be run.\n',
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({
            description:
              'The timezone that corresponds with the cron expression in the interval field. See the [list of accepted timezone values](https://docs.google.com/spreadsheets/d/1skhepi-q5l9LyaMUPZjU_V9gzTphNMqNyV6ST5mygEo/edit?usp=sharing).\n',
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExport: t.procedure.input(z.object({ workflow_id: z.int() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsWorkflowIdRun: t.procedure
    .input(
      z.object({
        workflow_id: z.int(),
        body: z
          .object({})
          .meta({
            examples: [
              {
                accountId: '4028905f5a87c0ff015a87d25ae90025',
                paymentId: '4028905f5a87c0ff015a889ddfb800c0',
              },
            ],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
