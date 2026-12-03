import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetConnectorsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSServerMigrationServiceV20161024GetConnectorsRouter = t.router({
  postXAmzTargetAWSServerMigrationServiceV20161024GetConnectors: t.procedure
    .input(
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    )
    .output(GetConnectorsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
