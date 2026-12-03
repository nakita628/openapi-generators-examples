import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ResetUserPasswordRequestSchema, ResetUserPasswordResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416ResetUserPasswordRouter = t.router({
  postXAmzTargetDirectoryService20150416ResetUserPassword: t.procedure
    .input(Schema.toStandardSchemaV1(ResetUserPasswordRequestSchema))
    .output(Schema.toStandardSchemaV1(ResetUserPasswordResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
