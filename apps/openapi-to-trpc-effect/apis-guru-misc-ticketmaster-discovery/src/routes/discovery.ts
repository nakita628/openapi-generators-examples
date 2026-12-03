import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const discoveryRouter = t.router({
  getDiscoveryV2Attractions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(Schema.isPattern(/^(name|relevance),(asc|desc)$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('relevance,desc')),
          ),
          classificationName: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          classificationId: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2AttractionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Classifications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(Schema.isPattern(/^name,asc|name,desc$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('name,asc')),
          ),
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsGenresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSegmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsSubgenresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2ClassificationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Events: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(
            Schema.isPattern(
              /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('relevance,desc'))),
          startDateTime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          endDateTime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          onsaleStartDateTime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          onsaleOnStartDate: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          onsaleOnAfterStartDate: Schema.String.pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          onsaleEndDateTime: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          city: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          stateCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          postalCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          venueId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          attractionId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          segmentId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          segmentName: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          classificationName: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          classificationId: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          marketId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          promoterId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          dmaId: Schema.String.check(Schema.isPattern(/^\s*$|^(\d+(,\d+)*)?$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('')),
          ),
          includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          clientVisibility: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('50')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefault(Effect.succeed('miles')),
          ),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2EventsIdImages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Suggest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('100')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefault(Effect.succeed('miles')),
          ),
          size: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('5'))),
          includeFuzzy: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          clientVisibility: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          includeTBA: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          includeTBD: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          segmentId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.String))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2Venues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.String.check(
            Schema.isPattern(/^(name|relevance|distance),(asc|desc)$/),
          ).pipe(Schema.withDecodingDefault(Effect.succeed('relevance,desc'))),
          stateCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          countryCode: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          latlong: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          radius: Schema.String.check(Schema.isPattern(/^\s*$|^0*1?\d{1,4}$/)).pipe(
            Schema.withDecodingDefault(Effect.succeed('50')),
          ),
          unit: Schema.Literals(['miles', 'km']).pipe(
            Schema.withDecodingDefault(Effect.succeed('miles')),
          ),
          geoPoint: Schema.String.check(
            Schema.isPattern(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          keyword: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          id: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))),
          source: Schema.optionalKey(
            Schema.Literals(['ticketmaster', ' universe', ' frontgate', ' tmr']),
          ),
          includeTest: Schema.optionalKey(Schema.Literals(['yes', ' no', ' only'])),
          page: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('0'))),
          size: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('20'))),
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
          includeSpellcheck: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscoveryV2VenuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          locale: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('en'))),
          includeLicensedContent: Schema.optionalKey(Schema.Literals(['yes', ' no'])),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
