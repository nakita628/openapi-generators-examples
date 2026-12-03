import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListRulesPackagesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetInspectorServiceListRulesPackagesRouter = t.router({
  postXAmzTargetInspectorServiceListRulesPackages: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(ListRulesPackagesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
