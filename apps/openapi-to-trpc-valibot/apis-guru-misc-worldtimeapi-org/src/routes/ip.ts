import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DateTimeJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const ipRouter = t.router({
  getIp: t.procedure.output(DateTimeJsonResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpIpv4: t.procedure
    .input(v.object({ ipv4: v.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpIpv4Txt: t.procedure.input(v.object({ ipv4: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
