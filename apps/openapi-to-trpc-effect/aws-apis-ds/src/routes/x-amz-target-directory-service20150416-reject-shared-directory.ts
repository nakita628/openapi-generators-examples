import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  RejectSharedDirectoryRequestSchema,
  RejectSharedDirectoryResultSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416RejectSharedDirectoryRouter = t.router({
  postXAmzTargetDirectoryService20150416RejectSharedDirectory: t.procedure
    .input(Schema.toStandardSchemaV1(RejectSharedDirectoryRequestSchema))
    .output(Schema.toStandardSchemaV1(RejectSharedDirectoryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
