import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeleteDomainEntryRequestSchema, DeleteDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128DeleteDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128DeleteDomainEntry: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteDomainEntryRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteDomainEntryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
