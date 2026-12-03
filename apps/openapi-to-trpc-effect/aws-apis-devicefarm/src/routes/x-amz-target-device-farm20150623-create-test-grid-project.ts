import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateTestGridProjectRequestSchema,
  CreateTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateTestGridProject: t.procedure
    .input(Schema.toStandardSchemaV1(CreateTestGridProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateTestGridProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
