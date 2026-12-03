import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DetectEntitiesV2RequestSchema, DetectEntitiesV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectEntitiesV2Router = t.router({
  postXAmzTargetComprehendMedical20181030DetectEntitiesV2: t.procedure
    .input(Schema.toStandardSchemaV1(DetectEntitiesV2RequestSchema))
    .output(Schema.toStandardSchemaV1(DetectEntitiesV2ResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
