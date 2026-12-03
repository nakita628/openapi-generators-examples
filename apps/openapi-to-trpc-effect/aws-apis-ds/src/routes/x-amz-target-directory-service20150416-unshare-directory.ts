import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UnshareDirectoryRequestSchema, UnshareDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UnshareDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416UnshareDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(UnshareDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(UnshareDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
