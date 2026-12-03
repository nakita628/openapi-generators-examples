import { initTRPC, TRPCError } from '@trpc/server'
import { DescribeObservationRequestSchema, DescribeObservationResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeObservationRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeObservation: t.procedure
    .input(DescribeObservationRequestSchema)
    .output(DescribeObservationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
