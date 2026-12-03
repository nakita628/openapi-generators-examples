import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { LicenseWithCountsSchema } from '../components'

const t = initTRPC.create()

export const licensesRouter = t.router({
  getLicenses: t.procedure
    .output(z.object({ licenses: z.array(LicenseWithCountsSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
