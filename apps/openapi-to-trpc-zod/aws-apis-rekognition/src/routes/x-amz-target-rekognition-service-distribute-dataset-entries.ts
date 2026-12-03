import { initTRPC, TRPCError } from '@trpc/server'
import {
  DistributeDatasetEntriesRequestSchema,
  DistributeDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDistributeDatasetEntriesRouter = t.router({
  postXAmzTargetRekognitionServiceDistributeDatasetEntries: t.procedure
    .input(DistributeDatasetEntriesRequestSchema)
    .output(DistributeDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
