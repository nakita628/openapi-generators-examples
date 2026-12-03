import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const sksClusterVersionRouter = t.router({
  getSksClusterVersion: t.procedure
    .input(z.object({ 'include-deprecated': z.string().exactOptional() }))
    .output(z.object({ 'sks-cluster-versions': z.array(z.string()).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
