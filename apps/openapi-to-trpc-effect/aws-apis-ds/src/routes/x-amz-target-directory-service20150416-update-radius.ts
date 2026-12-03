import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateRadiusRequestSchema, UpdateRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416UpdateRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416UpdateRadius: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateRadiusRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateRadiusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
