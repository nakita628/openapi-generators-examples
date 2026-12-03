import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const illustratorsRouter = t.router({
  getIllustrators: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIllustratorsIllustrator: t.procedure
    .input(v.object({ illustrator: v.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
