import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { BusinessNameSchema } from '../components'

const t = initTRPC.create()

export const businessNamesRouter = t.router({
  getBusinessNames: t.procedure.output(v.array(BusinessNameSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
