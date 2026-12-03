import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JobTypeSchema } from '../components'

const t = initTRPC.create()

export const jobTypesRouter = t.router({
  getJobTypes: t.procedure.output(z.array(JobTypeSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
