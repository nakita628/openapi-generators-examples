import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          point: Schema.optionalKey(Schema.Array(Schema.String)),
          from_point: Schema.optionalKey(Schema.Array(Schema.String)),
          to_point: Schema.optionalKey(Schema.Array(Schema.String)),
          point_hint: Schema.optionalKey(Schema.Array(Schema.String)),
          from_point_hint: Schema.optionalKey(Schema.Array(Schema.String)),
          to_point_hint: Schema.optionalKey(Schema.Array(Schema.String)),
          snap_prevention: Schema.optionalKey(Schema.Array(Schema.String)),
          curbside: Schema.optionalKey(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
          from_curbside: Schema.optionalKey(
            Schema.Array(Schema.Literals(['any', 'right', 'left'])),
          ),
          to_curbside: Schema.optionalKey(Schema.Array(Schema.Literals(['any', 'right', 'left']))),
          out_array: Schema.optionalKey(Schema.Array(Schema.String)),
          vehicle: Schema.optionalKey(VehicleProfileIdSchema),
          fail_fast: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          turn_costs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatrixResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(MatrixResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMatrixCalculate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Union([MatrixRequestSchema, SymmetricalMatrixRequestSchema]),
      ),
    )
    .output(Schema.toStandardSchemaV1(JobIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMatrixSolutionJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(MatrixResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
