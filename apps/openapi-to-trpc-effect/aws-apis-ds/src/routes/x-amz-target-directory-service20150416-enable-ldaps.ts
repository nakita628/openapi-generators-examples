import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableLDAPSRequestSchema, EnableLDAPSResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableLDAPSRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableLDAPS: t.procedure
    .input(Schema.toStandardSchemaV1(EnableLDAPSRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableLDAPSResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
