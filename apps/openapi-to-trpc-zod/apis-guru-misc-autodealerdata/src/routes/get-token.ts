import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  getGetToken: t.procedure
    .input(z.object({ apiID: z.string(), apiKey: z.string() }))
    .output(JSONWebTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetToken: t.procedure
    .input(z.object({ apiID: z.string(), apiKey: z.string() }))
    .output(JSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
