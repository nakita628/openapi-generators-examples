import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  LabelsSchema,
  VariablePropertiesSchema,
  VariableSchema,
  VariablesSchema,
} from '../components'

const t = initTRPC.create()

export const variablesRouter = t.router({
  getVariablesVariableIDLabels: t.procedure
    .input(z.object({ variableID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariablesVariableIDLabels: t.procedure
    .input(
      z.object({
        variableID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableIDLabelsLabelID: t.procedure
    .input(z.object({ variableID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariables: t.procedure
    .input(z.object({ org: z.string().exactOptional(), orgID: z.string().exactOptional() }))
    .output(VariablesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariables: t.procedure
    .input(VariableSchema)
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableID: t.procedure
    .input(z.object({ variableID: z.string() }))
    .output(VariableSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putVariablesVariableID: t.procedure
    .input(
      z.object({
        variableID: z.string(),
        links: z
          .object({
            self: z.url().exactOptional(),
            org: z.url().exactOptional(),
            labels: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        orgID: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        selected: z.array(z.string()).exactOptional(),
        sort_order: z.int().exactOptional(),
        labels: LabelsSchema.exactOptional(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableID: t.procedure
    .input(z.object({ variableID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchVariablesVariableID: t.procedure
    .input(
      z.object({
        variableID: z.string(),
        links: z
          .object({
            self: z.url().exactOptional(),
            org: z.url().exactOptional(),
            labels: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        orgID: z.string(),
        name: z.string(),
        description: z.string().exactOptional(),
        selected: z.array(z.string()).exactOptional(),
        sort_order: z.int().exactOptional(),
        labels: LabelsSchema.exactOptional(),
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
