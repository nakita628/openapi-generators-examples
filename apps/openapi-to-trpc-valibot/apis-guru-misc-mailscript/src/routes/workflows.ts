import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        workflow: v.string(),
        action: v.string(),
        active: v.optional(v.boolean()),
        input: v.string(),
        name: v.string(),
        trigger: v.optional(v.string()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflow: t.procedure.input(v.object({ workflow: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
