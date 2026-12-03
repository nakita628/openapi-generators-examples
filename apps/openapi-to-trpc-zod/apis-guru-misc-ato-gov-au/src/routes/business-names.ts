import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BusinessNameSchema } from '../components'

const t = initTRPC.create()

export const businessNamesRouter = t.router({
  getBusinessNames: t.procedure.output(z.array(BusinessNameSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
