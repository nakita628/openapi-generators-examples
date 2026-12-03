import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SksClusterDeprecatedResourceSchema } from '../components'

const t = initTRPC.create()

export const sksClusterDeprecatedResourcesRouter = t.router({
  getSksClusterDeprecatedResourcesId: t.procedure
    .input(z.object({ id: z.uuid() }))
    .output(z.array(SksClusterDeprecatedResourceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
