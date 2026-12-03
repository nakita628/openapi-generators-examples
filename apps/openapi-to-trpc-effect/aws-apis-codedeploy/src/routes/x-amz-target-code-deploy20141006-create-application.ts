import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateApplicationInputSchema, CreateApplicationOutputSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeDeploy20141006CreateApplicationRouter = t.router({
  postXAmzTargetCodeDeploy20141006CreateApplication: t.procedure
    .input(Schema.toStandardSchemaV1(CreateApplicationInputSchema))
    .output(Schema.toStandardSchemaV1(CreateApplicationOutputSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
