import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListDatabasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListDatabasesRouter = t.router({
  postXAmzTargetTimestream20181101ListDatabases: t.procedure
    .input(
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    )
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
