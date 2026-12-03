import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateDatasetEntriesRequestSchema,
  UpdateDatasetEntriesResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRekognitionServiceUpdateDatasetEntriesRouter = t.router({
  postXAmzTargetRekognitionServiceUpdateDatasetEntries: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDatasetEntriesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDatasetEntriesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
