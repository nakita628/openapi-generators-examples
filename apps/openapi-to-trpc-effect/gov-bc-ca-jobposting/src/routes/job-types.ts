import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobTypeSchema } from '../components'

const t = initTRPC.create()

export const jobTypesRouter = t.router({
  getJobTypes: t.procedure
    .output(Schema.toStandardSchemaV1(Schema.Array(JobTypeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
