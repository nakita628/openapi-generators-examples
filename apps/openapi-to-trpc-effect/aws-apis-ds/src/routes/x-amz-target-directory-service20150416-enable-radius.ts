import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EnableRadiusRequestSchema, EnableRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416EnableRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416EnableRadius: t.procedure
    .input(Schema.toStandardSchemaV1(EnableRadiusRequestSchema))
    .output(Schema.toStandardSchemaV1(EnableRadiusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
