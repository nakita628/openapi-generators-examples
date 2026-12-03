import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const hpRouter = t.router({
  getHp: t.procedure.output(z.array(z.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHpHp: t.procedure
    .input(z.object({ hp: z.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
