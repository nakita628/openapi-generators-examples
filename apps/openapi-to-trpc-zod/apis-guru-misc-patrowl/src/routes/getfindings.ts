import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FindingsSchema } from '../components'

const t = initTRPC.create()

export const getfindingsRouter = t.router({
  getGetfindingsScanId: t.procedure
    .input(z.object({ scanId: z.int() }))
    .output(FindingsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
