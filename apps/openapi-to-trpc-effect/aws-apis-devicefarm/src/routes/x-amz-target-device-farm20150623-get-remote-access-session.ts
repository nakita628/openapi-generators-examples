import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetRemoteAccessSessionRequestSchema,
  GetRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623GetRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623GetRemoteAccessSession: t.procedure
    .input(Schema.toStandardSchemaV1(GetRemoteAccessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(GetRemoteAccessSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
