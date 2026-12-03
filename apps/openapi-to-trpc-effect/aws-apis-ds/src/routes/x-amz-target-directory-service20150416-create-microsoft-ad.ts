import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateMicrosoftADRequestSchema, CreateMicrosoftADResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateMicrosoftADRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateMicrosoftAD: t.procedure
    .input(Schema.toStandardSchemaV1(CreateMicrosoftADRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateMicrosoftADResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
