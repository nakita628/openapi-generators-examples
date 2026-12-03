import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DateTimeJsonResponseSchema } from '../components'

const t = initTRPC.create()

export const ipRouter = t.router({
  getIp: t.procedure.output(DateTimeJsonResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIpIpv4: t.procedure
    .input(z.object({ ipv4: z.string() }))
    .output(DateTimeJsonResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpIpv4Txt: t.procedure.input(z.object({ ipv4: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
