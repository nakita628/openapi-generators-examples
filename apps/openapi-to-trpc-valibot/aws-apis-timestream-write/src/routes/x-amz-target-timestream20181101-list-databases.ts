import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListDatabasesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101ListDatabasesRouter = t.router({
  postXAmzTargetTimestream20181101ListDatabases: t.procedure
    .input(v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })))
    .output(ListDatabasesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
