import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeFHIRDatastoreRequestSchema,
  DescribeFHIRDatastoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRDatastore: t.procedure
    .input(DescribeFHIRDatastoreRequestSchema)
    .output(DescribeFHIRDatastoreResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
