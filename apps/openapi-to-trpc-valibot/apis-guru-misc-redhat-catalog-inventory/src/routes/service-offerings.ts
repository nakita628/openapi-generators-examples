import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
      }),
    )
    .output(ServiceOfferingsCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsId: t.procedure
    .input(v.object({ id: v.pipe(v.string(), v.regex(/^\d+$/)) }))
    .output(ServiceOfferingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdAppliedInventoriesTags: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        service_parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The provider specific parameters needed to compute list of used service inventories',
            ),
          ),
        ),
      }),
    )
    .output(v.array(TagSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postServiceOfferingsIdOrder: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
        provider_control_parameters: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The provider specific parameters needed to provision this service. This might include namespaces, special keys',
            ),
          ),
        ),
        service_parameters: v.optional(
          v.pipe(v.object({}), v.description('JSON object with provisioning parameters')),
        ),
        service_plan_id: v.optional(IDSchema),
      }),
    )
    .output(v.partial(v.object({ task_id: v.string() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceInstances: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(ServiceInstancesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServiceOfferingNodes: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(ServiceOfferingNodesCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceOfferingsIdServicePlans: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)), 100),
        offset: v.optional(v.pipe(v.number(), v.integer(), v.minValue(0)), 0),
        filter: v.optional(v.object({})),
        sort_by: v.optional(v.object({})),
        id: v.pipe(v.string(), v.regex(/^\d+$/)),
      }),
    )
    .output(ServicePlansCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
