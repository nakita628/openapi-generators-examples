import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateContactMethodRequestSchema, CreateContactMethodResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128CreateContactMethodRouter = t.router({
  postXAmzTargetLightsail20161128CreateContactMethod: t.procedure
    .input(Schema.toStandardSchemaV1(CreateContactMethodRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateContactMethodResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
