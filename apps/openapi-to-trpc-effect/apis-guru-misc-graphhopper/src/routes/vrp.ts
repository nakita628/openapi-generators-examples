import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobIdSchema, RequestSchema, ResponseSchema } from '../components'

const t = initTRPC.create()

export const vrpRouter = t.router({
  postVrp: t.procedure
    .input(Schema.toStandardSchemaV1(RequestSchema))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVrpOptimize: t.procedure
    .input(Schema.toStandardSchemaV1(RequestSchema))
    .output(Schema.toStandardSchemaV1(JobIdSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVrpSolutionJobId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
