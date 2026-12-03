import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  getDiscoveryV2Attractions: t.procedure
    .input(
      v.object({
        sort: v.optional(
          v.pipe(v.string(), v.regex(/^(name|relevance),(asc|desc)$/)),
          'relevance,desc',
        ),
        classificationName: v.optional(v.array(v.any())),
        classificationId: v.optional(v.array(v.any())),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2AttractionsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Classifications: t.procedure
    .input(
      v.object({
        sort: v.optional(v.pipe(v.string(), v.regex(/^name,asc|name,desc$/)), 'name,asc'),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsGenresId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSegmentsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSubgenresId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Events: t.procedure
    .input(
      v.object({
        sort: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
            ),
          ),
          'relevance,desc',
        ),
        startDateTime: v.optional(v.string(), ''),
        endDateTime: v.optional(v.string(), ''),
        onsaleStartDateTime: v.optional(v.string(), ''),
        onsaleOnStartDate: v.optional(v.string(), ''),
        onsaleOnAfterStartDate: v.optional(v.string(), ''),
        onsaleEndDateTime: v.optional(v.string(), ''),
        city: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        stateCode: v.optional(v.string(), ''),
        postalCode: v.optional(v.string(), ''),
        venueId: v.optional(v.string(), ''),
        attractionId: v.optional(v.string(), ''),
        segmentId: v.optional(v.string(), ''),
        segmentName: v.optional(v.string(), ''),
        classificationName: v.optional(v.array(v.any())),
        classificationId: v.optional(v.array(v.any())),
        marketId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        promoterId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        dmaId: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), ''),
        includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
        includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
        clientVisibility: v.optional(v.string(), ''),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsIdImages: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Suggest: t.procedure
    .input(
      v.object({
        keyword: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '100'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        size: v.optional(v.string(), '5'),
        includeFuzzy: v.optional(v.picklist(['yes', ' no'])),
        clientVisibility: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
        includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
        segmentId: v.optional(v.string(), ''),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .output(v.string())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Venues: t.procedure
    .input(
      v.object({
        sort: v.optional(
          v.pipe(v.string(), v.regex(/^(name|relevance|distance),(asc|desc)$/)),
          'relevance,desc',
        ),
        stateCode: v.optional(v.string(), ''),
        countryCode: v.optional(v.string(), ''),
        latlong: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
        radius: v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50'),
        unit: v.optional(v.picklist(['miles', 'km']), 'miles'),
        geoPoint: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
        keyword: v.optional(v.string(), ''),
        id: v.optional(v.string(), ''),
        source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
        includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
        page: v.optional(v.string(), '0'),
        size: v.optional(v.string(), '20'),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
        includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2VenuesId: t.procedure
    .input(
      v.object({
        id: v.string(),
        locale: v.optional(v.string(), 'en'),
        includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
