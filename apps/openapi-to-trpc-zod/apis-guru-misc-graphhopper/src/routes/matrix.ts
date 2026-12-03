import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        point: z.array(z.string()).exactOptional(),
        from_point: z.array(z.string()).exactOptional(),
        to_point: z.array(z.string()).exactOptional(),
        point_hint: z.array(z.string()).exactOptional(),
        from_point_hint: z.array(z.string()).exactOptional(),
        to_point_hint: z.array(z.string()).exactOptional(),
        snap_prevention: z.array(z.string()).exactOptional(),
        curbside: z.array(z.enum(['any', 'right', 'left'])).exactOptional(),
        from_curbside: z.array(z.enum(['any', 'right', 'left'])).exactOptional(),
        to_curbside: z.array(z.enum(['any', 'right', 'left'])).exactOptional(),
        out_array: z.array(z.string()).exactOptional(),
        vehicle: VehicleProfileIdSchema.exactOptional(),
        fail_fast: z.boolean().default(true).exactOptional(),
        turn_costs: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrix: t.procedure
    .input(z.xor([MatrixRequestSchema, SymmetricalMatrixRequestSchema]))
    .output(MatrixResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrixCalculate: t.procedure
    .input(z.xor([MatrixRequestSchema, SymmetricalMatrixRequestSchema]))
    .output(JobIdSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatrixSolutionJobId: t.procedure
    .input(z.object({ jobId: z.string() }))
    .output(MatrixResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
