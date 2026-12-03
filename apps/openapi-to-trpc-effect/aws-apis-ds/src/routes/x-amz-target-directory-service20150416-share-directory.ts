import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ShareDirectoryRequestSchema, ShareDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ShareDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416ShareDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(ShareDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ShareDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
