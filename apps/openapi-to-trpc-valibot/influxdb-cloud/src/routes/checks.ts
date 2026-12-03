import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 20),
        orgID: v.string(),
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
    .input(v.object({ checkID: v.string() }))
    .output(CheckSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putChecksCheckID: t.procedure
    .input(v.object({ checkID: v.string(), body: CheckSchema }))
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckID: t.procedure.input(v.object({ checkID: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchChecksCheckID: t.procedure
    .input(
      v.object({
        checkID: v.string(),
        name: v.optional(v.string()),
        description: v.optional(v.string()),
        status: v.optional(v.picklist(['active', 'inactive'])),
      }),
    )
    .output(CheckSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDLabels: t.procedure
    .input(v.object({ checkID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postChecksCheckIDLabels: t.procedure
    .input(
      v.object({
        checkID: v.string(),
        labelID: v.pipe(v.string(), v.description('A label ID.\nSpecifies the label to attach.\n')),
      }),
    )
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteChecksCheckIDLabelsLabelID: t.procedure
    .input(v.object({ checkID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChecksCheckIDQuery: t.procedure
    .input(v.object({ checkID: v.string() }))
    .output(FluxResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
