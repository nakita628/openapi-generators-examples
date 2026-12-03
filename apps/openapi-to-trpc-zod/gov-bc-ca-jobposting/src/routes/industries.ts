import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IndustrySchema } from '../components'

const t = initTRPC.create()

export const IndustriesRouter = t.router({
  getIndustries: t.procedure.output(z.array(IndustrySchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
