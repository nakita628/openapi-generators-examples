import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  DisassociateResolverQueryLogConfigRequestSchema,
  DisassociateResolverQueryLogConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigRouter = t.router({
  postXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig: t.procedure
    .input(Schema.toStandardSchemaV1(DisassociateResolverQueryLogConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(DisassociateResolverQueryLogConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
