import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateRemoteAccessSessionRequestSchema,
  CreateRemoteAccessSessionResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623CreateRemoteAccessSessionRouter = t.router({
  postXAmzTargetDeviceFarm20150623CreateRemoteAccessSession: t.procedure
    .input(Schema.toStandardSchemaV1(CreateRemoteAccessSessionRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateRemoteAccessSessionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
