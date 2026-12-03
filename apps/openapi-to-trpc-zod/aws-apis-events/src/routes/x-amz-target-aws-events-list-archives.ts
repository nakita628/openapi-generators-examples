import { initTRPC, TRPCError } from '@trpc/server'
import { ListArchivesRequestSchema, ListArchivesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListArchivesRouter = t.router({
  postXAmzTargetAWSEventsListArchives: t.procedure
    .input(ListArchivesRequestSchema)
    .output(ListArchivesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
