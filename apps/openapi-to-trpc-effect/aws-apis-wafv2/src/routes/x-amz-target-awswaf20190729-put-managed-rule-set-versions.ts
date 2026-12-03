import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  PutManagedRuleSetVersionsRequestSchema,
  PutManagedRuleSetVersionsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSWAF20190729PutManagedRuleSetVersionsRouter = t.router({
  postXAmzTargetAWSWAF20190729PutManagedRuleSetVersions: t.procedure
    .input(Schema.toStandardSchemaV1(PutManagedRuleSetVersionsRequestSchema))
    .output(Schema.toStandardSchemaV1(PutManagedRuleSetVersionsResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
