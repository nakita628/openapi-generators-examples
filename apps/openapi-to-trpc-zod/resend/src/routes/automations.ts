import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AutomationConnectionSchema,
  AutomationRunSchema,
  AutomationSchema,
  AutomationStepSchema,
  CancelAutomationRunResponseSchema,
  CreateAutomationRequestSchema,
  CreateAutomationResponseSchema,
  DeleteAutomationResponseSchema,
  DuplicateAutomationResponseSchema,
  ListAutomationRunsResponseSchema,
  ListAutomationsResponseSchema,
  PatchAutomationResponseSchema,
  StopAutomationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const automationsRouter = t.router({
  getAutomations: t.procedure
    .input(
      z.object({
        status: z.enum(['enabled', 'disabled']).exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListAutomationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomations: t.procedure
    .input(CreateAutomationRequestSchema)
    .output(CreateAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationId: t.procedure
    .input(z.object({ automation_id: z.uuid() }))
    .output(AutomationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAutomationsAutomationId: t.procedure
    .input(z.object({ automation_id: z.uuid() }))
    .output(DeleteAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAutomationsAutomationId: t.procedure
    .input(
      z.object({
        automation_id: z.uuid(),
        name: z
          .string()
          .min(1)
          .meta({ description: 'The name of the automation.' })
          .exactOptional(),
        status: z
          .enum(['enabled', 'disabled'])
          .meta({ description: 'The status of the automation.' })
          .exactOptional(),
        steps: z
          .array(AutomationStepSchema)
          .min(1)
          .max(150)
          .meta({
            description:
              'The steps that compose the automation workflow. Must be provided together with `connections`.',
          })
          .exactOptional(),
        connections: z
          .array(AutomationConnectionSchema)
          .meta({
            description:
              'The connections between steps in the automation graph. Must be provided together with `steps`.',
          })
          .exactOptional(),
      }),
    )
    .output(PatchAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdDuplicate: t.procedure
    .input(z.object({ automation_id: z.uuid() }))
    .output(DuplicateAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdStop: t.procedure
    .input(z.object({ automation_id: z.uuid() }))
    .output(StopAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRuns: t.procedure
    .input(
      z.object({
        automation_id: z.uuid(),
        status: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ListAutomationRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAutomationsAutomationIdRunsRunId: t.procedure
    .input(z.object({ automation_id: z.uuid(), run_id: z.uuid() }))
    .output(AutomationRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAutomationsAutomationIdRunsRunIdCancel: t.procedure
    .input(z.object({ automation_id: z.uuid(), run_id: z.uuid() }))
    .output(CancelAutomationRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
