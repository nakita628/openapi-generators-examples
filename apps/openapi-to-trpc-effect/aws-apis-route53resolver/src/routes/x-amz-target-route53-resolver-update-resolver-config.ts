import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateResolverConfigRequestSchema,
  UpdateResolverConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResolverConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResolverConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
