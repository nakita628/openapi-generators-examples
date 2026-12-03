import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFHIRDatastoreRequestSchema, CreateFHIRDatastoreResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeCreateFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeCreateFHIRDatastore: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFHIRDatastoreRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateFHIRDatastoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
