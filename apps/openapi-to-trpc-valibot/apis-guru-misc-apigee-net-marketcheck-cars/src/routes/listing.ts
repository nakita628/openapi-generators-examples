import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HeavyEquipmentsListingSchema,
  ListingExtraAttributesSchema,
  ListingMediaSchema,
  ListingSchema,
  MotorcycleListingSchema,
  RVListingSchema,
} from '../components'

const t = initTRPC.create()

export const listingRouter = t.router({
  getListingCarAuctionId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
        include_relevant_links: v.optional(v.boolean(), false),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdMedia: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
        include_relevant_links: v.optional(v.boolean(), false),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdMedia: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdMedia: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarId: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
        include_relevant_links: v.optional(v.boolean(), false),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdMedia: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        append_api_key: v.optional(v.boolean(), true),
        id: v.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentId: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(HeavyEquipmentsListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdMedia: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleId: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(MotorcycleListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdMedia: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkId: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdMedia: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvId: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdExtra: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdMedia: t.procedure
    .input(v.object({ api_key: v.optional(v.string()), id: v.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
