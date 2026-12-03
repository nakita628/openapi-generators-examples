import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServicepackSchema } from '../components'

const t = initTRPC.create()

export const servicepacksRouter = t.router({
  getServicepacks: t.procedure.output(z.array(ServicepackSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
