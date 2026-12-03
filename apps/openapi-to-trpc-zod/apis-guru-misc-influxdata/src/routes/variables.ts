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
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        links: z
          .object({
            labels: z.url().exactOptional(),
            org: z.url().exactOptional(),
            self: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string(),
        orgID: z.string(),
        selected: z.array(z.string()).exactOptional(),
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
        arguments: VariablePropertiesSchema,
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        description: z.string().exactOptional(),
        id: z.string().meta({ readOnly: true }).exactOptional(),
        labels: LabelsSchema.exactOptional(),
        links: z
          .object({
            labels: z.url().exactOptional(),
            org: z.url().exactOptional(),
            self: z.url().exactOptional(),
          })
          .meta({ readOnly: true })
          .exactOptional(),
        name: z.string(),
        orgID: z.string(),
        selected: z.array(z.string()).exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVariablesVariableIDLabels: t.procedure
    .input(z.object({ variableID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariablesVariableIDLabels: t.procedure
    .input(z.object({ variableID: z.string(), labelID: z.string().exactOptional() }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVariablesVariableIDLabelsLabelID: t.procedure
    .input(z.object({ variableID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
