import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CreateResolverQueryLogConfigRequestSchema,
  CreateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverCreateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverCreateResolverQueryLogConfig: t.procedure
    .input(Schema.toStandardSchemaV1(CreateResolverQueryLogConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateResolverQueryLogConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
