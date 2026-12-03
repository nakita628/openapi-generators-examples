import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  InstallToRemoteAccessSessionRequestSchema,
  InstallToRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623InstallToRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623InstallToRemoteAccessSession: t.procedure
    .input(Schema.toStandardSchemaV1(InstallToRemoteAccessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(InstallToRemoteAccessSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
