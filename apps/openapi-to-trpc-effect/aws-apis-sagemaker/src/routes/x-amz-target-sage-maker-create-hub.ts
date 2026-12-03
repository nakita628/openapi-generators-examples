import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateHubRequestSchema, CreateHubResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateHubRouter = t.router({
  postXAmzTargetSageMakerCreateHub: t.procedure
    .input(Schema.toStandardSchemaV1(CreateHubRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateHubResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
