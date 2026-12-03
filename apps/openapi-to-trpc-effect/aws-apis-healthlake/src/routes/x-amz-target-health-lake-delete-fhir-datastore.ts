import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteFHIRDatastoreRequestSchema, DeleteFHIRDatastoreResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDeleteFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeDeleteFHIRDatastore: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteFHIRDatastoreRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteFHIRDatastoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
