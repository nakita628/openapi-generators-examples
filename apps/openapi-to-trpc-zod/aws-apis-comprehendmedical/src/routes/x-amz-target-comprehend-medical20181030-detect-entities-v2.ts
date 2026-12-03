import { initTRPC, TRPCError } from '@trpc/server'
import { DetectEntitiesV2RequestSchema, DetectEntitiesV2ResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetComprehendMedical20181030DetectEntitiesV2Router = t.router({
  postXAmzTargetComprehendMedical20181030DetectEntitiesV2: t.procedure
    .input(DetectEntitiesV2RequestSchema)
    .output(DetectEntitiesV2ResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
