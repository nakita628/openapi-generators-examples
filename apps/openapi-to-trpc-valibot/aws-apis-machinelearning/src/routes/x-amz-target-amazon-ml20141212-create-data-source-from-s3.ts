import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateDataSourceFromS3InputSchema,
  CreateDataSourceFromS3OutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromS3Router = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromS3: t.procedure
    .input(CreateDataSourceFromS3InputSchema)
    .output(CreateDataSourceFromS3OutputSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
