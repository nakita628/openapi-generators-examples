import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DescribeObservationRequestSchema, DescribeObservationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeObservationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeObservation: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeObservationRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeObservationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
