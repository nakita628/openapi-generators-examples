import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetCodeStar20170419UpdateProjectRouter = t.router({
  postXAmzTargetCodeStar20170419UpdateProject: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
