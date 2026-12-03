import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IDSchema,
  ServiceInstancesCollectionSchema,
  ServiceOfferingNodesCollectionSchema,
  ServiceOfferingSchema,
  ServiceOfferingsCollectionSchema,
  ServicePlansCollectionSchema,
  TagSchema,
} from '../components'

const t = initTRPC.create()

export const serviceOfferingsRouter = t.router({
  getServiceOfferings: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
      }),
    )
    .output(ServiceOfferingsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsId: t.procedure
    .input(z.object({ id: z.string().regex(/^\d+$/) }))
    .output(ServiceOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdAppliedInventoriesTags: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        service_parameters: z
          .object({})
          .meta({
            description:
              'The provider specific parameters needed to compute list of used service inventories',
          })
          .exactOptional(),
      }),
    )
    .output(z.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdOrder: t.procedure
    .input(
      z.object({
        id: z.string().regex(/^\d+$/),
        provider_control_parameters: z
          .object({})
          .meta({
            description:
              'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
          })
          .exactOptional(),
        service_parameters: z
          .object({})
          .meta({ description: 'JSON object with provisioning parameters' })
          .exactOptional(),
        service_plan_id: IDSchema.exactOptional(),
      }),
    )
    .output(z.object({ task_id: z.string().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceInstances: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceInstancesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceOfferingNodes: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServicePlans: t.procedure
    .input(
      z.object({
        limit: z.int().min(1).max(1000).default(100).exactOptional(),
        offset: z.int().min(0).default(0).exactOptional(),
        filter: z.object({}).exactOptional(),
        sort_by: z.object({}).exactOptional(),
        id: z.string().regex(/^\d+$/),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
