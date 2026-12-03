import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeContinuousBackupsInputSchema,
  DescribeContinuousBackupsOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDynamoDB20120810DescribeContinuousBackupsRouter = t.router({
  postXAmzTargetDynamoDB20120810DescribeContinuousBackups: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeContinuousBackupsInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeContinuousBackupsOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
