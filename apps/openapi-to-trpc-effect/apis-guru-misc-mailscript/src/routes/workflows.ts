import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AddWorkflowRequestSchema,
  GetAllWorkflowsResponseSchema,
  SetWorkflowRequestSchema,
} from '../components'

const t = initTRPC.create()

export const workflowsRouter = t.router({
  getWorkflows: t.procedure
    .output(Schema.toStandardSchemaV1(GetAllWorkflowsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflows: t.procedure
    .input(Schema.toStandardSchemaV1(AddWorkflowRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWorkflowsSet: t.procedure
    .input(Schema.toStandardSchemaV1(SetWorkflowRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putWorkflowsWorkflow: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          workflow: Schema.String,
          action: Schema.String,
          active: Schema.optionalKey(Schema.Boolean),
          input: Schema.String,
          name: Schema.String,
          trigger: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWorkflowsWorkflow: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ workflow: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
