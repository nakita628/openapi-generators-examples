import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AcceptSharedDirectoryRequestSchema,
  AcceptSharedDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416AcceptSharedDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416AcceptSharedDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(AcceptSharedDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(AcceptSharedDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
