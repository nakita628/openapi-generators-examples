import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { LicenseWithCountsSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(v.partial(v.object({ licenses: v.array(LicenseWithCountsSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
