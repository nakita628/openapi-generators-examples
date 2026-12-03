import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RetrieveTapeArchiveInputSchema, RetrieveTapeArchiveOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630RetrieveTapeArchiveRouter = t.router({
  postXAmzTargetStorageGateway20130630RetrieveTapeArchive: t.procedure
    .input(Schema.toStandardSchemaV1(RetrieveTapeArchiveInputSchema))
    .output(Schema.toStandardSchemaV1(RetrieveTapeArchiveOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
