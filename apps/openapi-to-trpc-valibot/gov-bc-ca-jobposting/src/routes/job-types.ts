import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JobTypeSchema } from '../components'

const t = initTRPC.create()

export const jobTypesRouter = t.router({
  getJobTypes: t.procedure.output(v.array(JobTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
