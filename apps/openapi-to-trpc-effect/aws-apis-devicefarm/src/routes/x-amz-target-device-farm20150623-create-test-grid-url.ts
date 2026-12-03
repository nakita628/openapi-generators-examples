import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateTestGridUrlRequestSchema, CreateTestGridUrlResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateTestGridUrlRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateTestGridUrl: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTestGridUrlRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTestGridUrlResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
