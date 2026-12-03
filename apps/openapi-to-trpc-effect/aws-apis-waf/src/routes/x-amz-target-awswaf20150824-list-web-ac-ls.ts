import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20150824ListWebACLsRouter = t.router({
  postXAmzTargetAWSWAF20150824ListWebACLs: t.procedure
    .input(Schema.toStandardSchemaV1(ListWebACLsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListWebACLsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
