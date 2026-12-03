import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BelegSchema } from '../components'

const t = initTRPC.create()

export const belegeRouter = t.router({
  getBelegeBelegUuid: t.procedure
    .input(z.object({ belegUuid: z.string() }))
    .output(BelegSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
