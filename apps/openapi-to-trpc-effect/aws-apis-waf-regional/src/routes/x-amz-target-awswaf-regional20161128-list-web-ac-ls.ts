import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ListWebACLsRequestSchema, ListWebACLsResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAFRegional20161128ListWebACLsRouter = t.router({
  postXAmzTargetAWSWAFRegional20161128ListWebACLs: t.procedure
    .input(Schema.toStandardSchemaV1(ListWebACLsRequestSchema))
    .output(Schema.toStandardSchemaV1(ListWebACLsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
