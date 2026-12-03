import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sksClusterVersionRouter = t.router({
  getSksClusterVersion: t.procedure
    .input(v.partial(v.object({ 'include-deprecated': v.string() })))
    .output(v.partial(v.object({ 'sks-cluster-versions': v.array(v.string()) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
