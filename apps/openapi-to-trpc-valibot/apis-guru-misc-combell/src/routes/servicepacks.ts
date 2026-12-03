import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ServicepackSchema } from '../components'

const t = initTRPC.create()

export const servicepacksRouter = t.router({
  getServicepacks: t.procedure.output(v.array(ServicepackSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
