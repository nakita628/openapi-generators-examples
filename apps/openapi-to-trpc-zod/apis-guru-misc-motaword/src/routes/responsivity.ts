import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ResponsivityListSchema } from '../components'

const t = initTRPC.create()

export const responsivityRouter = t.router({
  getResponsivity: t.procedure
    .input(z.object({ period: z.enum(['monthly', 'weekly']).default('monthly').exactOptional() }))
    .output(ResponsivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
