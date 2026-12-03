import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ListRemoteAccessSessionsRequestSchema,
  ListRemoteAccessSessionsResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDeviceFarm20150623ListRemoteAccessSessionsRouter = t.router({
  postXAmzTargetDeviceFarm20150623ListRemoteAccessSessions: t.procedure
    .input(Schema.toStandardSchemaV1(ListRemoteAccessSessionsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListRemoteAccessSessionsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
