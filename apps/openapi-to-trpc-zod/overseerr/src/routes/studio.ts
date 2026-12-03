import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const studioRouter = t.router({
  getStudioStudioId: t.procedure
    .input(z.object({ studioId: z.number().meta({ examples: [2] }) }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
