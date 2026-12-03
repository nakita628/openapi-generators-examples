import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  GetResolverDnssecConfigRequestSchema,
  GetResolverDnssecConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverDnssecConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverDnssecConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverDnssecConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverDnssecConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
