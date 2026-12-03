import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeFHIRDatastoreRequestSchema,
  DescribeFHIRDatastoreResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetHealthLakeDescribeFHIRDatastoreRouter = t.router({
  postXAmzTargetHealthLakeDescribeFHIRDatastore: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeFHIRDatastoreRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeFHIRDatastoreResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
