import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  JobIdSchema,
  MatrixRequestSchema,
  MatrixResponseSchema,
  SymmetricalMatrixRequestSchema,
  VehicleProfileIdSchema,
} from '../components'

const t = initTRPC.create()

export const matrixRouter = t.router({
  getMatrix: t.procedure
    .input(
      v.object({
        point: v.optional(v.array(v.string())),
        from_point: v.optional(v.array(v.string())),
        to_point: v.optional(v.array(v.string())),
        point_hint: v.optional(v.array(v.string())),
        from_point_hint: v.optional(v.array(v.string())),
        to_point_hint: v.optional(v.array(v.string())),
        snap_prevention: v.optional(v.array(v.string())),
        curbside: v.optional(v.array(v.picklist(['any', 'right', 'left']))),
        from_curbside: v.optional(v.array(v.picklist(['any', 'right', 'left']))),
        to_curbside: v.optional(v.array(v.picklist(['any', 'right', 'left']))),
        out_array: v.optional(v.array(v.string())),
        vehicle: v.optional(VehicleProfileIdSchema),
        fail_fast: v.optional(v.boolean(), true),
        turn_costs: v.optional(v.boolean(), false),
      }),
    )
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrix: t.procedure
    .input(v.union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]))
    .output(MatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrixCalculate: t.procedure
    .input(v.union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]))
    .output(JobIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatrixSolutionJobId: t.procedure
    .input(v.object({ jobId: v.string() }))
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
