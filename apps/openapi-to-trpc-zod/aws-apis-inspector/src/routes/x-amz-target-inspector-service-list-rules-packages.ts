import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListRulesPackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceListRulesPackages: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(ListRulesPackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
