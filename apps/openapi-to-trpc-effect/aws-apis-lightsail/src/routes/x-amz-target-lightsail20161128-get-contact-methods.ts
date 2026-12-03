import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetContactMethodsRequestSchema, GetContactMethodsResultSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetLightsail20161128GetContactMethodsRouter = t.router({
  postXAmzTargetLightsail20161128GetContactMethods: t.procedure
    .input(Schema.toStandardSchemaV1(GetContactMethodsRequestSchema))
    .output(Schema.toStandardSchemaV1(GetContactMethodsResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
