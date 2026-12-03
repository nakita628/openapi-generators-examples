import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDirectoryRequestSchema, CreateDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
