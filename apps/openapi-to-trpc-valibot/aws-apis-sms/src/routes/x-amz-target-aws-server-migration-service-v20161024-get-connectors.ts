import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetConnectorsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors: t.procedure
    .input(v.partial(v.object({ maxResults: v.string(), nextToken: v.string() })))
    .output(GetConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
