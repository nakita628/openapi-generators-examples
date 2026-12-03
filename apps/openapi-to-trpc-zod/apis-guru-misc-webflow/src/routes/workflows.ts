import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(
      z.object({ nextToken: z.string().exactOptional(), maxResults: z.string().exactOptional() }),
    )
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
    .input(z.object({ workflowId: z.string() }))
    .output(WorkflowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowId: t.procedure
    .input(z.object({ workflowId: z.string() }))
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowId: t.procedure
    .input(z.object({ workflowId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowId: t.procedure
    .input(
      z.object({
        workflowId: z.string(),
        completedConfig: z
          .strictObject({
            environment: z.record(z.string(), z.string()).exactOptional(),
            environmentSecrets: z
              .array(z.string().regex(/^las:secret:[a-f0-9]{32}$/))
              .exactOptional(),
            imageUrl: z.string(),
            secretId: z
              .string()
              .regex(/^las:secret:[a-f0-9]{32}$/)
              .exactOptional(),
          })
          .exactOptional(),
        description: z.string().max(4096).nullable().exactOptional(),
        errorConfig: z
          .strictObject({
            email: z
              .string()
              .regex(/^[A-Za-z0-9][-+._A-Za-z0-9]*@([-_.A-Za-z0-9]+\.)+[A-Za-z]{2,}$/)
              .exactOptional(),
            manualRetry: z.boolean().exactOptional(),
          })
          .exactOptional(),
        name: z.string().max(4096).nullable().exactOptional(),
      }),
    )
    .output(WorkflowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutions: t.procedure
    .input(
      z.object({
        fromStartTime: z.string().exactOptional(),
        toStartTime: z.string().exactOptional(),
        workflowId: z.string(),
        nextToken: z.string().exactOptional(),
        order: z.string().exactOptional(),
        status: z.string().exactOptional(),
        maxResults: z.string().exactOptional(),
        sortBy: z.string().exactOptional(),
      }),
    )
    .output(WorkflowExecutionsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsWorkflowIdExecutions: t.procedure
    .input(z.object({ workflowId: z.string(), input: z.object({}) }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutions: t.procedure
    .input(z.object({ workflowId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(z.object({ executionId: z.string(), workflowId: z.string() }))
    .output(WorkflowExecutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(z.object({ executionId: z.string(), workflowId: z.string() }))
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(z.object({ executionId: z.string(), workflowId: z.string(), body: EmptySchema }))
    .output(EmptySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWorkflowsWorkflowIdExecutionsExecutionId: t.procedure
    .input(
      z.object({
        executionId: z.string(),
        workflowId: z.string(),
        nextTransitionId: z.union([
          z.string().regex(/^las:transition:[a-f0-9]{32}$/),
          z.string().regex(/^las:transition:commons-[0-9A-Za-z-]+$/),
        ]),
      }),
    )
    .output(WorkflowExecutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
