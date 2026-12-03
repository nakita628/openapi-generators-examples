import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeDatabaseRequestSchema, DescribeDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101DescribeDatabase: t.procedure
    .input(DescribeDatabaseRequestSchema)
    .output(DescribeDatabaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
