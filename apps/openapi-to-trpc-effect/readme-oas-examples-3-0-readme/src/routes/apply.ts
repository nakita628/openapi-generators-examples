import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ApplySchema, JobOpeningSchema } from '../components'

const t = initTRPC.create()

export const applyRouter = t.router({
  getApply: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JobOpeningSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApply: t.procedure.input(Schema.toStandardSchemaV1(ApplySchema)).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
