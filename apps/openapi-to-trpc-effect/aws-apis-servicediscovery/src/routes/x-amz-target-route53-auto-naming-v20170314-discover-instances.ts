import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DiscoverInstancesRequestSchema, DiscoverInstancesResponseSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetRoute53AutoNamingV20170314DiscoverInstancesRouter = t.router({
  postXAmzTargetRoute53AutoNamingV20170314DiscoverInstances: t.procedure
    .input(Schema.toStandardSchemaV1(DiscoverInstancesRequestSchema))
    .output(Schema.toStandardSchemaV1(DiscoverInstancesResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
