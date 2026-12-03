import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const illustratorsRouter = t.router({
  getIllustrators: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIllustratorsIllustrator: t.procedure
    .input(z.object({ illustrator: z.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
