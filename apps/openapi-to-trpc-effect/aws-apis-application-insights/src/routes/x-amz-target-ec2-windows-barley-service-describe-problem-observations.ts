import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DescribeProblemObservationsRequestSchema,
  DescribeProblemObservationsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsRouter = t.router({
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservations: t.procedure
    .input(Schema.toStandardSchemaV1(DescribeProblemObservationsRequestSchema))
    .output(Schema.toStandardSchemaV1(DescribeProblemObservationsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
