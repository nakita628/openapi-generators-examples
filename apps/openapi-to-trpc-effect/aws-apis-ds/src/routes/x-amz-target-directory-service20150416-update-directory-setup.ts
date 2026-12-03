import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDirectorySetupRequestSchema, UpdateDirectorySetupResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateDirectorySetupRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateDirectorySetup: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDirectorySetupRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDirectorySetupResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
