import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateFleetInputSchema, CreateFleetOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftCreateFleetRouter = t.router({
  postXAmzTargetGameLiftCreateFleet: t.procedure
    .input(Schema.toStandardSchemaV1(CreateFleetInputSchema))
    .output(Schema.toStandardSchemaV1(CreateFleetOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
