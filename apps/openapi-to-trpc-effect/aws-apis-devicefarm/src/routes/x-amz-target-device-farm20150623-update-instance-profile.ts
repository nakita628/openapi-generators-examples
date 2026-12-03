import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateInstanceProfileRequestSchema,
  UpdateInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623UpdateInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623UpdateInstanceProfile: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateInstanceProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateInstanceProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
