import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  UpdateResolverDnssecConfigRequestSchema,
  UpdateResolverDnssecConfigResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53ResolverUpdateResolverDnssecConfigRouter = t.router({
  postXAmzTargetRoute53ResolverUpdateResolverDnssecConfig: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateResolverDnssecConfigRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateResolverDnssecConfigResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
