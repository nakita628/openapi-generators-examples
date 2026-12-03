import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataSourceFromRDSInputSchema,
  CreateDataSourceFromRDSOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromRDSRouter = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromRDS: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataSourceFromRDSInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDataSourceFromRDSOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
