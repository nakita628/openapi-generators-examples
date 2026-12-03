import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeDatabaseRequestSchema, DescribeDatabaseResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetTimestream20181101DescribeDatabaseRouter = t.router({
  postXAmzTargetTimestream20181101DescribeDatabase: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeDatabaseRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeDatabaseResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
