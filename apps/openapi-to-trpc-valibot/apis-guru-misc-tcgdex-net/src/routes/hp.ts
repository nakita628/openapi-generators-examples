import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StringEndpointSchema } from '../components'

const t = initTRPC.create()

export const hpRouter = t.router({
  getHp: t.procedure.output(v.array(v.string())).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHpHp: t.procedure
    .input(v.object({ hp: v.string() }))
    .output(StringEndpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
