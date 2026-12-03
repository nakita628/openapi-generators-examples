import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddInstanceFleetInputSchema, AddInstanceFleetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetElasticMapReduceAddInstanceFleetRouter = t.router({
  postXAmzTargetElasticMapReduceAddInstanceFleet: t.procedure
    .input(Schema.toStandardSchemaV1(AddInstanceFleetInputSchema))
    .output(Schema.toStandardSchemaV1(AddInstanceFleetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
