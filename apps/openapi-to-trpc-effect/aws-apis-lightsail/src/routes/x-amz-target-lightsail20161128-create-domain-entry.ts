import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateDomainEntryRequestSchema, CreateDomainEntryResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateDomainEntryRouter = t.router({
  postXAmzTargetLightsail20161128CreateDomainEntry: t.procedure
    .input(Schema.toStandardSchemaV1(CreateDomainEntryRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateDomainEntryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
