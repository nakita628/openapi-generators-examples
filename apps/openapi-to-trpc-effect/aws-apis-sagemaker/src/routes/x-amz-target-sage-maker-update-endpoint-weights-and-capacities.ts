import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateEndpointWeightsAndCapacitiesInputSchema,
  UpdateEndpointWeightsAndCapacitiesOutputSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateEndpointWeightsAndCapacitiesRouter = t.router({
  postXAmzTargetSageMakerUpdateEndpointWeightsAndCapacities: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateEndpointWeightsAndCapacitiesInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateEndpointWeightsAndCapacitiesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
