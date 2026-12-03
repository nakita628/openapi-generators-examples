import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  CheckSchema,
  ChecksSchema,
  FluxResponseSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  PostCheckSchema,
} from '../components'

const t = initTRPC.create()

export const checksRouter = t.router({
  getChecks: t.procedure
    .input(
      z.object({
        offset: z.int().min(0).exactOptional(),
        limit: z.int().min(1).max(100).default(20).exactOptional(),
        orgID: z.string(),
      }),
    )
    .output(ChecksSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecks: t.procedure
    .input(PostCheckSchema)
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckID: t.procedure
    .input(z.object({ checkID: z.string() }))
    .output(CheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecksCheckID: t.procedure
    .input(z.object({ checkID: z.string(), body: CheckSchema }))
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckID: t.procedure.input(z.object({ checkID: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChecksCheckID: t.procedure
    .input(
      z.object({
        checkID: z.string(),
        name: z.string().exactOptional(),
        description: z.string().exactOptional(),
        status: z.enum(['active', 'inactive']).exactOptional(),
      }),
    )
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDLabels: t.procedure
    .input(z.object({ checkID: z.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecksCheckIDLabels: t.procedure
    .input(
      z.object({
        checkID: z.string(),
        labelID: z.string().meta({ description: 'A label ID.\nSpecifies the label to attach.\n' }),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckIDLabelsLabelID: t.procedure
    .input(z.object({ checkID: z.string(), labelID: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDQuery: t.procedure
    .input(z.object({ checkID: z.string() }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
