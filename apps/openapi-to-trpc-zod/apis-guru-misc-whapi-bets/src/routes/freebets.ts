import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FreeBetSchema } from '../components'

const t = initTRPC.create()

export const freebetsRouter = t.router({
  getFreebets: t.procedure
    .input(
      z.object({
        fields: z.array(z.string()).exactOptional(),
        include: z.array(z.string()).exactOptional(),
        exclude: z.array(z.string()).exactOptional(),
      }),
    )
    .output(FreeBetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
