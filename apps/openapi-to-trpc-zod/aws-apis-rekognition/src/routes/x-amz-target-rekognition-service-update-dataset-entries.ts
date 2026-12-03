import { initTRPC, TRPCError } from '@trpc/server'
import {
  UpdateDatasetEntriesRequestSchema,
  UpdateDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceUpdateDatasetEntriesRouter = t.router({
  postXAmzTargetRekognitionServiceUpdateDatasetEntries: t.procedure
    .input(UpdateDatasetEntriesRequestSchema)
    .output(UpdateDatasetEntriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
