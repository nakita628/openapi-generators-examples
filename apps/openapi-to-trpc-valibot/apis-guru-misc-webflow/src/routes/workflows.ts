import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  EmptySchema,
  PostWorkflowsSchema,
  WorkflowExecutionSchema,
  WorkflowExecutionsSchema,
  WorkflowSchema,
  WorkflowsSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .input(v.partial(v.object({ nextToken: v.string(), maxResults: v.string() })))
    .output(WorkflowsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(PostWorkflowsSchema)
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflows: t.procedure
    .input(EmptySchema)
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflowId: v.string() }))
    .output(WorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflowId: v.string() }))
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowId: t.procedure
    .input(v.object({ workflowId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      v.object({
        workflowId: v.string(),
        completedConfig: v.optional(
          v.strictObject({
            environment: v.optional(v.record(v.string(), v.string())),
            environmentSecrets: v.optional(
              v.array(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
            ),
            imageUrl: v.string(),
            secretId: v.optional(v.pipe(v.string(), v.regex(/^las:secret:[a-f0-9]{32}$/))),
          }),
        ),
        description: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
        errorConfig: v.optional(
          v.partial(
            v.strictObject({
              email: v.pipe(
                v.string(),
                v.regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/),
              ),
              manualRetry: v.boolean(),
            }),
          ),
        ),
        name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(4096)))),
      }),
    )
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      v.object({
        fromStartTime: v.optional(v.string()),
        toStartTime: v.optional(v.string()),
        workflowId: v.string(),
        nextToken: v.optional(v.string()),
        order: v.optional(v.string()),
        status: v.optional(v.string()),
        maxResults: v.optional(v.string()),
        sortBy: v.optional(v.string()),
      }),
    )
    .output(WorkflowExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdExecutions: t.procedure
    .input(v.object({ workflowId: v.string(), input: v.object({}) }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutions: t.procedure
    .input(v.object({ workflowId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(v.object({ executionId: v.string(), workflowId: v.string() }))
    .output(WorkflowExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(v.object({ executionId: v.string(), workflowId: v.string() }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(v.object({ executionId: v.string(), workflowId: v.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      v.object({
        executionId: v.string(),
        workflowId: v.string(),
        nextTransitionId: v.union([
          v.pipe(v.string(), v.regex(/^las:transition:[a-f0-9]{32}$/)),
          v.pipe(v.string(), v.regex(/^las:transition:commons-[0-9A-Za-z-]+$/)),
        ]),
      }),
    )
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
