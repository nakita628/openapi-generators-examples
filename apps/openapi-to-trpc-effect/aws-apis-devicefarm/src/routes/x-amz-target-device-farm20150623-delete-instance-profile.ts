import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteInstanceProfileRequestSchema,
  DeleteInstanceProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteInstanceProfileRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteInstanceProfile: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteInstanceProfileRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteInstanceProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
