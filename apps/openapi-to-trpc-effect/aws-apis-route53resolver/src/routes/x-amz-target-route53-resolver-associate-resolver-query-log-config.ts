import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  AssociateResolverQueryLogConfigRequestSchema,
  AssociateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverAssociateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig: t.procedure
    .input(Schema.toStandardSchemaV1(AssociateResolverQueryLogConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(AssociateResolverQueryLogConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
