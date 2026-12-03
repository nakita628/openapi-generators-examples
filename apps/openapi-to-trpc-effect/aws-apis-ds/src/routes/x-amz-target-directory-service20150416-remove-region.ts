import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { RemoveRegionRequestSchema, RemoveRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RemoveRegionRouter = t.router({
  postXAmzTargetDirectoryService20150416RemoveRegion: t.procedure
    .input(Schema.toStandardSchemaV1(RemoveRegionRequestSchema))
    .output(Schema.toStandardSchemaV1(RemoveRegionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
