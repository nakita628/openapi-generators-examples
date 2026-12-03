import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTapesInputSchema, CreateTapesOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetStorageGateway20130630CreateTapesRouter = t.router({
  postXAmzTargetStorageGateway20130630CreateTapes: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTapesInputSchema))
    .output(Schema.toStandardSchemaV1(CreateTapesOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
