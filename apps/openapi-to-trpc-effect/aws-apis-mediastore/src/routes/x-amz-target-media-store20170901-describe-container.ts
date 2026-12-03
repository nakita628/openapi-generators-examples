import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeContainerInputSchema, DescribeContainerOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMediaStore20170901DescribeContainerRouter = t.router({
  postXAmzTargetMediaStore20170901DescribeContainer: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeContainerInputSchema))
    .output(Schema.toStandardSchemaV1(DescribeContainerOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
