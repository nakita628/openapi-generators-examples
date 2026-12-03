import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
        include_relevant_links: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarAuctionIdMedia: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
        include_relevant_links: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarFsboIdMedia: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarUkIdMedia: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarId: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
        include_relevant_links: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingCarIdMedia: t.procedure
    .input(
      z.object({
        api_key: z.string().exactOptional(),
        append_api_key: z.boolean().default(true).exactOptional(),
        id: z.string(),
      }),
    )
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentId: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(HeavyEquipmentsListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingHeavyEquipmentIdMedia: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleId: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(MotorcycleListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingMotorcycleIdMedia: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkId: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvUkIdMedia: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvId: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(RVListingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdExtra: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingExtraAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getListingRvIdMedia: t.procedure
    .input(z.object({ api_key: z.string().exactOptional(), id: z.string() }))
    .output(ListingMediaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
