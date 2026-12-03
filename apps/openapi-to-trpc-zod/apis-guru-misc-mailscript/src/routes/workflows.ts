import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddWorkflowRequestSchema,
  GetAllWorkflowsResponseSchema,
  SetWorkflowRequestSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure.output(GetAllWorkflowsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflows: t.procedure.input(AddWorkflowRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postWorkflowsSet: t.procedure.input(SetWorkflowRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putWorkflowsWorkflow: t.procedure
    .input(
      z.object({
        workflow: z.string(),
        action: z.string(),
        active: z.boolean().exactOptional(),
        input: z.string(),
        name: z.string(),
        trigger: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflow: t.procedure.input(z.object({ workflow: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
