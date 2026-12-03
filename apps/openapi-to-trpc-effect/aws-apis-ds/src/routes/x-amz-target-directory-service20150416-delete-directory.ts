import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDirectoryRequestSchema, DeleteDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DeleteDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416DeleteDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
