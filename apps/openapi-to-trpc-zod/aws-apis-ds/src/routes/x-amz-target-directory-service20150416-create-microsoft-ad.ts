import { initTRPC, TRPCError } from '@trpc/server'
import { CreateMicrosoftADRequestSchema, CreateMicrosoftADResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetDirectoryService20150416CreateMicrosoftADRouter = t.router({
  postXAmzTargetDirectoryService20150416CreateMicrosoftAD: t.procedure
    .input(CreateMicrosoftADRequestSchema)
    .output(CreateMicrosoftADResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
