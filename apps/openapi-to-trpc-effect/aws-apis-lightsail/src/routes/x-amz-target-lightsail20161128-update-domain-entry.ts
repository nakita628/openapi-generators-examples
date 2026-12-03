import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateDomainEntryRequestSchema, UpdateDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128UpdateDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128UpdateDomainEntry: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateDomainEntryRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateDomainEntryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
