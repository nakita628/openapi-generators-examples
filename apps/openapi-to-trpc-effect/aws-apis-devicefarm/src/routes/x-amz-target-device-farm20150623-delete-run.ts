import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteRunRequestSchema, DeleteRunResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteRunRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteRun: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRunRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRunResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
