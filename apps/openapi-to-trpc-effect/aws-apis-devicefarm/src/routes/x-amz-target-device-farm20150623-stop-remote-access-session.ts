import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StopRemoteAccessSessionRequestSchema,
  StopRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623StopRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623StopRemoteAccessSession: t.procedure
    .input(Schema.toStandardSchemaV1(StopRemoteAccessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(StopRemoteAccessSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
