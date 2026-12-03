import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteRemoteAccessSessionRequestSchema,
  DeleteRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623DeleteRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623DeleteRemoteAccessSession: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteRemoteAccessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteRemoteAccessSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
