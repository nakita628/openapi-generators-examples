import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteProjectRequestSchema, DeleteProjectResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteProject: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
