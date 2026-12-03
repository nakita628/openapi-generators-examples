import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { IndustrySchema } from '../components'

const t = initTRPC.create()

export const IndustriesRouter = t.router({
  getIndustries: t.procedure.output(v.array(IndustrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
