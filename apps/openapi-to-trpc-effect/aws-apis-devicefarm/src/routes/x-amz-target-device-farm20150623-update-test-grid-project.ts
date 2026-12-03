import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateTestGridProjectRequestSchema,
  UpdateTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateTestGridProject: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateTestGridProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateTestGridProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
