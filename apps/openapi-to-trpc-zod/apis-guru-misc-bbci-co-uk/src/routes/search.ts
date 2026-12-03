import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearch: t.procedure
    .input(
      z.object({
        q: z.string(),
        lang: z.enum(['en', 'cy', 'ga', 'gd', 'pi']),
        rights: z.enum(['mobile', 'tv', 'web']).default('web'),
        availability: z.enum(['all', 'available']).default('available'),
      }),
    )
    .output(IblSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
