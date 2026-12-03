import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { AddRegionRequestSchema, AddRegionResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AddRegionRouter = t.router({
  postXAmzTargetDirectoryService20150416AddRegion: t.procedure
    .input(Schema.toStandardSchemaV1(AddRegionRequestSchema))
    .output(Schema.toStandardSchemaV1(AddRegionResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
