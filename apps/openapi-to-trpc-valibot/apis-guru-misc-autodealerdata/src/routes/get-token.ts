import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JSONWebTokenSchema } from '../components'

const t = initTRPC.create()

export const getTokenRouter = t.router({
  getGetToken: t.procedure
    .input(v.object({ apiID: v.string(), apiKey: v.string() }))
    .output(JSONWebTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postGetToken: t.procedure
    .input(v.object({ apiID: v.string(), apiKey: v.string() }))
    .output(JSONWebTokenSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
