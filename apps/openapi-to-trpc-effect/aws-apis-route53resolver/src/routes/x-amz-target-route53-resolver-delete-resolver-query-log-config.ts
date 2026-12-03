import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DeleteResolverQueryLogConfigRequestSchema,
  DeleteResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDeleteResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverDeleteResolverQueryLogConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DeleteResolverQueryLogConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DeleteResolverQueryLogConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
