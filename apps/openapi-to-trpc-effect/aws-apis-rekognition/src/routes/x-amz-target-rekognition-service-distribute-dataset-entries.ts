import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DistributeDatasetEntriesRequestSchema,
  DistributeDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceDistributeDatasetEntriesRouter = t.router({
  postXAmzTargetRekognitionServiceDistributeDatasetEntries: t.procedure
    .input(Schema.toStandardSchemaV1(DistributeDatasetEntriesRequestSchema))
    .output(Schema.toStandardSchemaV1(DistributeDatasetEntriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
