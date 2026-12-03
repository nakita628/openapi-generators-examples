import { initTRPC, TRPCError } from '@trpc/server'
import { CreateFHIRDatastoreRequestSchema, CreateFHIRDatastoreResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeCreateFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeCreateFHIRDatastore: t.procedure
    .input(CreateFHIRDatastoreRequestSchema)
    .output(CreateFHIRDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
