import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { FreeBetSchema } from '../components'

const t = initTRPC.create()

export const freebetsRouter = t.router({
  getFreebets: t.procedure
    .input(
      v.partial(
        v.object({
          fields: v.array(v.string()),
          include: v.array(v.string()),
          exclude: v.array(v.string()),
        }),
      ),
    )
    .output(FreeBetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
