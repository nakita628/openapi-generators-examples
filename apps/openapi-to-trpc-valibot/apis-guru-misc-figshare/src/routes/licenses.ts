import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LicenseSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure.output(v.array(LicenseSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
