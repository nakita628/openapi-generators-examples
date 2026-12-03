import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DisableRadiusRequestSchema, DisableRadiusResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416DisableRadiusRouter = t.router({
  postXAmzTargetDirectoryService20150416DisableRadius: t.procedure
    .input(Schema.toStandardSchemaV1(DisableRadiusRequestSchema))
    .output(Schema.toStandardSchemaV1(DisableRadiusResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
