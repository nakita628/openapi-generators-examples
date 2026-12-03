import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetResolverConfigRequestSchema, GetResolverConfigResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverGetResolverConfigRouter = t.router({
  postXAmzTargetRoute53ResolverGetResolverConfig: t.procedure
    .input(Schema.toStandardSchemaV1(GetResolverConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(GetResolverConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
