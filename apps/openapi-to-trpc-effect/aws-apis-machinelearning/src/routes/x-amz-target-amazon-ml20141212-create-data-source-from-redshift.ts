import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateDataSourceFromRedshiftInputSchema,
  CreateDataSourceFromRedshiftOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAmazonML20141212CreateDataSourceFromRedshiftRouter = t.router({
  postXAmzTargetAmazonML20141212CreateDataSourceFromRedshift: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDataSourceFromRedshiftInputSchema))
    .output(Schema.toStandardSchemaV1(CreateDataSourceFromRedshiftOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
