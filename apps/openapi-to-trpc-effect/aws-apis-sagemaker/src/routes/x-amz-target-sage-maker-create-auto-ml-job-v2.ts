import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAutoMLJobV2RequestSchema, CreateAutoMLJobV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerCreateAutoMLJobV2Router = t.router({
  postXAmzTargetSageMakerCreateAutoMLJobV2: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAutoMLJobV2RequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAutoMLJobV2ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
