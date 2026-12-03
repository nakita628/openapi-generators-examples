import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisableClientAuthenticationRequestSchema,
  DisableClientAuthenticationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableClientAuthenticationRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableClientAuthentication: t.procedure
    .input(Schema.toStandardSchemaV1(DisableClientAuthenticationRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableClientAuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
