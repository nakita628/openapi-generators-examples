import { initTRPC, TRPCError } from '@trpc/server'
import {
  DescribeProblemObservationsRequestSchema,
  DescribeProblemObservationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations: t.procedure
    .input(DescribeProblemObservationsRequestSchema)
    .output(DescribeProblemObservationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
