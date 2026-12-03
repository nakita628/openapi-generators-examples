import { initTRPC, TRPCError } from '@trpc/server'
import { DeleteFHIRDatastoreRequestSchema, DeleteFHIRDatastoreResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDeleteFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeDeleteFHIRDatastore: t.procedure
    .input(DeleteFHIRDatastoreRequestSchema)
    .output(DeleteFHIRDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
