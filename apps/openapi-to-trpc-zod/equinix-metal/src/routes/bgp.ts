import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { BgpSessionSchema } from '../components'

const t = initTRPC.create()

export const bgpRouter = t.router({
  getBgpSessionsId: t.procedure
    .input(z.object({ id: z.uuid(), include: z.array(z.string()).exactOptional() }))
    .output(BgpSessionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putBgpSessionsId: t.procedure
    .input(z.object({ id: z.uuid(), body: z.boolean() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteBgpSessionsId: t.procedure.input(z.object({ id: z.uuid() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
