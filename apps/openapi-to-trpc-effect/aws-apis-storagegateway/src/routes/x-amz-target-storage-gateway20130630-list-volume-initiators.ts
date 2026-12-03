import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListVolumeInitiatorsInputSchema, ListVolumeInitiatorsOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630ListVolumeInitiatorsRouter = t.router({
  postXAmzTargetStorageGateway20130630ListVolumeInitiators: t.procedure
    .input(Schema.toStandardSchemaV1(ListVolumeInitiatorsInputSchema))
    .output(Schema.toStandardSchemaV1(ListVolumeInitiatorsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
