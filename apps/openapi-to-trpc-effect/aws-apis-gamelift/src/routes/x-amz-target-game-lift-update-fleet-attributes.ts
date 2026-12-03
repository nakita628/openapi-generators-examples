import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateFleetAttributesInputSchema, UpdateFleetAttributesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetGameLiftUpdateFleetAttributesRouter = t.router({
  postXAmzTargetGameLiftUpdateFleetAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateFleetAttributesInputSchema))
    .output(Schema.toStandardSchemaV1(UpdateFleetAttributesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
