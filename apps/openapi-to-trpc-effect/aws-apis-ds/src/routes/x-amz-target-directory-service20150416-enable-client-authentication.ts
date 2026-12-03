import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  EnableClientAuthenticationRequestSchema,
  EnableClientAuthenticationResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableClientAuthenticationRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableClientAuthentication: t.procedure
    .input(Schema.toStandardSchemaV1(EnableClientAuthenticationRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableClientAuthenticationResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
