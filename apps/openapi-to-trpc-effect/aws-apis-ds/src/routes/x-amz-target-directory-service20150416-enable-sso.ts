import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableSsoRequestSchema, EnableSsoResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableSsoRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableSso: t.procedure
    .input(Schema.toStandardSchemaV1(EnableSsoRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableSsoResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
