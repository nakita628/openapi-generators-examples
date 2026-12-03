import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateProjectRequestSchema, UpdateProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateProject: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
