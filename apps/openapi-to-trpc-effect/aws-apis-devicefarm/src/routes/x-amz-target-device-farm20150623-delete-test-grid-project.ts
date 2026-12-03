import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteTestGridProjectRequestSchema,
  DeleteTestGridProjectResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteTestGridProjectRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteTestGridProject: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteTestGridProjectRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteTestGridProjectResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
