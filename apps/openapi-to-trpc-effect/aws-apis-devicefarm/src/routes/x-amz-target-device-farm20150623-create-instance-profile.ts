import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateInstanceProfileRequestSchema,
  CreateInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateInstanceProfile: t.procedure
    .input(Schema.toStandardSchemaV1(CreateInstanceProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateInstanceProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
