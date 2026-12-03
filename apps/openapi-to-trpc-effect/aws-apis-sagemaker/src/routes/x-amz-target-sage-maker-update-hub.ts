import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateHubRequestSchema, UpdateHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerUpdateHubRouter = t.router({
  postXAmzTargetSageMakerUpdateHub: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateHubRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateHubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
