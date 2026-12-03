import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  getDiscoveryV2Attractions: t.procedure
    .input(
      z.object({
        sort: z
          .string()
          .regex(/^(name|relevance),(asc|desc)$/)
          .default('relevance,desc')
          .exactOptional(),
        classificationName: z.array(z.any()).exactOptional(),
        classificationId: z.array(z.any()).exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2AttractionsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Classifications: t.procedure
    .input(
      z.object({
        sort: z
          .string()
          .regex(/^name,asc|name,desc$/)
          .default('name,asc')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsGenresId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSegmentsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSubgenresId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Events: t.procedure
    .input(
      z.object({
        sort: z
          .string()
          .regex(
            /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
          )
          .default('relevance,desc')
          .exactOptional(),
        startDateTime: z.string().default('').exactOptional(),
        endDateTime: z.string().default('').exactOptional(),
        onsaleStartDateTime: z.string().default('').exactOptional(),
        onsaleOnStartDate: z.string().default('').exactOptional(),
        onsaleOnAfterStartDate: z.string().default('').exactOptional(),
        onsaleEndDateTime: z.string().default('').exactOptional(),
        city: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        stateCode: z.string().default('').exactOptional(),
        postalCode: z.string().default('').exactOptional(),
        venueId: z.string().default('').exactOptional(),
        attractionId: z.string().default('').exactOptional(),
        segmentId: z.string().default('').exactOptional(),
        segmentName: z.string().default('').exactOptional(),
        classificationName: z.array(z.any()).exactOptional(),
        classificationId: z.array(z.any()).exactOptional(),
        marketId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        promoterId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        dmaId: z
          .string()
          .regex(/^\s*$|^(\d+(,\d+)*)?$/)
          .default('')
          .exactOptional(),
        includeTBA: z.enum(['yes', ' no', ' only']).exactOptional(),
        includeTBD: z.enum(['yes', ' no', ' only']).exactOptional(),
        clientVisibility: z.string().default('').exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('50')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsIdImages: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Suggest: t.procedure
    .input(
      z.object({
        keyword: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('100')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        size: z.string().default('5').exactOptional(),
        includeFuzzy: z.enum(['yes', ' no']).exactOptional(),
        clientVisibility: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        includeTBA: z.enum(['yes', ' no', ' only']).exactOptional(),
        includeTBD: z.enum(['yes', ' no', ' only']).exactOptional(),
        segmentId: z.string().default('').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .output(z.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Venues: t.procedure
    .input(
      z.object({
        sort: z
          .string()
          .regex(/^(name|relevance|distance),(asc|desc)$/)
          .default('relevance,desc')
          .exactOptional(),
        stateCode: z.string().default('').exactOptional(),
        countryCode: z.string().default('').exactOptional(),
        latlong: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
          )
          .default('')
          .exactOptional(),
        radius: z
          .string()
          .regex(/^\s*$|^0*1?\d{1,4}$/)
          .default('50')
          .exactOptional(),
        unit: z.enum(['miles', 'km']).default('miles').exactOptional(),
        geoPoint: z
          .string()
          .regex(
            /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
          )
          .default('')
          .exactOptional(),
        keyword: z.string().default('').exactOptional(),
        id: z.string().default('').exactOptional(),
        source: z.enum(['ticketmaster', ' universe', ' frontgate', ' tmr']).exactOptional(),
        includeTest: z.enum(['yes', ' no', ' only']).exactOptional(),
        page: z.string().default('0').exactOptional(),
        size: z.string().default('20').exactOptional(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
        includeSpellcheck: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2VenuesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        locale: z.string().default('en').exactOptional(),
        includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
