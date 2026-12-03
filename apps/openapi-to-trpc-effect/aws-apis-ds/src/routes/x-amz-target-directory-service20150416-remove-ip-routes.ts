import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveIpRoutesRequestSchema, RemoveIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveIpRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveIpRoutesRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveIpRoutesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
