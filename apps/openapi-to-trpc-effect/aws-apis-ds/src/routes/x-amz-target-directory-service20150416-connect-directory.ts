import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ConnectDirectoryRequestSchema, ConnectDirectoryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ConnectDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416ConnectDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(ConnectDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(ConnectDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
