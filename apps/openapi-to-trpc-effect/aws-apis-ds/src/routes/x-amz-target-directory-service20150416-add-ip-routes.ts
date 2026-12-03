import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddIpRoutesRequestSchema, AddIpRoutesResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AddIpRoutesRouter = t.router({
  postXAmzTargetDirectoryService20150416AddIpRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(AddIpRoutesRequestSchema))
    .output(Schema.toStandardSchemaV1(AddIpRoutesResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
