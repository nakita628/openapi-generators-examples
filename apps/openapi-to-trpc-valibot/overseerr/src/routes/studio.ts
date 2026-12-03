import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProductionCompanySchema } from '../components'

const t = initTRPC.create()

export const studioRouter = t.router({
  getStudioStudioId: t.procedure
    .input(v.object({ studioId: v.pipe(v.number(), v.metadata({ examples: [2] })) }))
    .output(ProductionCompanySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
