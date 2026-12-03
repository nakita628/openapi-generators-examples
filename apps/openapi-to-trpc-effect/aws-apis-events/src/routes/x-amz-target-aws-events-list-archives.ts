import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListArchivesRequestSchema, ListArchivesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSEventsListArchivesRouter = t.router({
  postXAmzTargetAWSEventsListArchives: t.procedure
    .input(Schema.toStandardSchemaV1(ListArchivesRequestSchema))
    .output(Schema.toStandardSchemaV1(ListArchivesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
