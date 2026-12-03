import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ServiceOfferingNodeSchema, ServiceOfferingNodesCollectionSchema } from '../components'

const t = initTRPC.create()

export const serviceOfferingNodesRouter = t.router({
  getServiceOfferingNodes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingNodesId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceOfferingNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
