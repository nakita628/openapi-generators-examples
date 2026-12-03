import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateS3ResourcesRequestSchema, UpdateS3ResourcesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetMacieServiceUpdateS3ResourcesRouter = t.router({
  postXAmzTargetMacieServiceUpdateS3Resources: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateS3ResourcesRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateS3ResourcesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
