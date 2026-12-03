import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverQueryLogConfigRequestSchema,
  GetResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverQueryLogConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverQueryLogConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverQueryLogConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
