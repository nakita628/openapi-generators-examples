import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateSettingsRequestSchema, UpdateSettingsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateSettingsRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateSettings: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateSettingsRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateSettingsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
