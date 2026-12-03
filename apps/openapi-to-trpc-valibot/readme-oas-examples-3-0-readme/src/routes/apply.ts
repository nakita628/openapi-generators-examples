import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ApplySchema, JobOpeningSchema } from '../components'

const t = initTRPC.create()

export const applyRouter = t.router({
  getApply: t.procedure.output(v.array(JobOpeningSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApply: t.procedure.input(ApplySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
