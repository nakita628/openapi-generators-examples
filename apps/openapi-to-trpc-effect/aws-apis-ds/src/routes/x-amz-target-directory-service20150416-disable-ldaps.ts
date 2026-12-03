import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableLDAPSRequestSchema, DisableLDAPSResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableLDAPSRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableLDAPS: t.procedure
    .input(Schema.toStandardSchemaV1(DisableLDAPSRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableLDAPSResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
