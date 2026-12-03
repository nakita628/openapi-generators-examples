import { type } from 'arktype'

export const AlertIdSchema = type('string').describe('The identifier of the alert message.')

export type AlertIdSchema = typeof AlertIdSchema.infer

export const NWSZoneIDSchema = type('string')
  .and(
    /^(A[KLMNRSZ]|C[AOT]|D[CE]|F[LM]|G[AMU]|I[ADLN]|K[SY]|L[ACEHMOS]|M[ADEHINOPST]|N[CDEHJMVY]|O[HKR]|P[AHKMRSWZ]|S[CDL]|T[NX]|UT|V[AIT]|W[AIVY]|[HR]I)[CZ]\d{3}$/,
  )
  .describe(
    'UGC identifier for a NWS forecast zone or county.\nThe first two letters will correspond to either a state code or marine area code (see #/components/schemas/StateTerritoryCode and #/components/schemas/MarineAreaCode for lists of valid letter combinations).\nThe third letter will be Z for public/fire zone or C for county.\n',
  )

export type NWSZoneIDSchema = typeof NWSZoneIDSchema.infer

export const AlertStatusSchema = type("'Actual' | 'Exercise' | 'System' | 'Test' | 'Draft'")

export type AlertStatusSchema = typeof AlertStatusSchema.infer

export const AlertMessageTypeSchema = type("'Alert' | 'Update' | 'Cancel' | 'Ack' | 'Error'")

export type AlertMessageTypeSchema = typeof AlertMessageTypeSchema.infer

export const AlertSeveritySchema = type("'Extreme' | 'Severe' | 'Moderate' | 'Minor' | 'Unknown'")

export type AlertSeveritySchema = typeof AlertSeveritySchema.infer

export const AlertCertaintySchema = type(
  "'Observed' | 'Likely' | 'Possible' | 'Unlikely' | 'Unknown'",
)

export type AlertCertaintySchema = typeof AlertCertaintySchema.infer

export const AlertUrgencySchema = type("'Immediate' | 'Expected' | 'Future' | 'Past' | 'Unknown'")

export type AlertUrgencySchema = typeof AlertUrgencySchema.infer

export const AlertSchema = type({
  'id?': AlertIdSchema,
  'areaDesc?': type('string').describe('A textual description of the area affected by the alert.'),
  'geocode?': type({
    'UGC?': type(NWSZoneIDSchema)
      .array()
      .describe('A list of NWS public zone or county identifiers.'),
    'SAME?': type(type('string').and(/^\d{6}$/))
      .array()
      .describe('A list of SAME (Specific Area Message Encoding) codes for affected counties.'),
  }).describe('Lists of codes for NWS public zones and counties affected by the alert.'),
  'affectedZones?': type('string.url[]').describe(
    'An array of API links for zones affected by the alert. This is an API-specific extension field and is not part of the CAP specification.\n',
  ),
  'references?': type(
    type({
      '@id?': type('string.url').describe('An API link to the prior alert.'),
      'identifier?': AlertIdSchema,
      'sender?': type('string').describe('The sender of the prior alert.'),
      'sent?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The time the prior alert was sent.'),
    }),
  )
    .array()
    .describe('A list of prior alerts that this alert updates or replaces.'),
  'sent?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time of the origination of the alert message.'),
  'effective?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The effective time of the information of the alert message.'),
  'onset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The expected time of the beginning of the subject event of the alert message.'),
  'expires?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The expiry time of the information of the alert message.'),
  'ends?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The expected end time of the subject event of the alert message.'),
  'status?': AlertStatusSchema,
  'messageType?': AlertMessageTypeSchema,
  'category?': type(
    "'Met' | 'Geo' | 'Safety' | 'Security' | 'Rescue' | 'Fire' | 'Health' | 'Env' | 'Transport' | 'Infra' | 'CBRNE' | 'Other'",
  ).describe('The code denoting the category of the subject event of the alert message.'),
  'severity?': AlertSeveritySchema,
  'certainty?': AlertCertaintySchema,
  'urgency?': AlertUrgencySchema,
  'event?': type('string').describe(
    'The text denoting the type of the subject event of the alert message.',
  ),
  'sender?': type('string').describe('Email address of the NWS webmaster.'),
  'senderName?': type('string').describe('The text naming the originator of the alert message.'),
  'headline?': type('string | null').describe('The text headline of the alert message.'),
  'description?': type('string').describe(
    'The text describing the subject event of the alert message.',
  ),
  'instruction?': type('string | null').describe(
    'The text describing the recommended action to be taken by recipients of the alert message.\n',
  ),
  'note?': type('string | null').describe(
    'The text note accompanying the alert message. Per CAP spec, this should accompany alerts with a status of "Test".\n',
  ),
  'response?': type(
    "'Shelter' | 'Evacuate' | 'Prepare' | 'Execute' | 'Avoid' | 'Monitor' | 'Assess' | 'AllClear' | 'None'",
  ).describe(
    'The code denoting the type of action recommended for the target audience.\nThis corresponds to responseType in the CAP specification.\n',
  ),
  'parameters?': type({ '[string]': 'unknown[]' }).describe(
    'System-specific additional parameters associated with the alert message.\nThe keys in this object correspond to parameter definitions in the NWS CAP specification.\n',
  ),
  'scope?': type("'Public' | 'Restricted' | 'Private'").describe(
    'The code denoting the intended distribution of the alert message.',
  ),
  'code?': type('string').describe('The code denoting the special handling of the alert message.'),
  'language?': type('string').describe(
    'The code denoting the language of the info sub-element of the alert message.',
  ),
  'web?': type('string').describe(
    'The identifier of the hyperlink associating additional information within the alert message.',
  ),
  'eventCode?': type({ '[string]': 'unknown[]' }).describe(
    'System-specific code identifiying the event type of the alert message The keys in this object correspond to eventCode definitions in the NWS CAP specification.\n',
  ),
}).describe(
  'An object representing a public alert message.\nUnless otherwise noted, the fields in this object correspond to the National Weather Service CAP v1.2 specification, which extends the OASIS Common Alerting Protocol (CAP) v1.2 specification and USA Integrated Public Alert and Warning System (IPAWS) Profile v1.0. Refer to this documentation for more complete information.\nhttp://docs.oasis-open.org/emergency/cap/v1.2/CAP-v1.2-os.html http://docs.oasis-open.org/emergency/cap/v1.2/ipaws-profile/v1.0/cs01/cap-v1.2-ipaws-profile-cs01.html https://vlab.noaa.gov/web/nws-common-alerting-protocol/cap-documentation\n',
)

export type AlertSchema = typeof AlertSchema.infer

export const ActiveAlertCollectionSchema = type({
  'title?': type('string').describe('A title describing the alert collection'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time a change occurred to this collection'),
})

export type ActiveAlertCollectionSchema = typeof ActiveAlertCollectionSchema.infer

export const PaginationInfoSchema = type({
  next: type('string.url').describe('A link to the next page of records'),
  '+': 'reject',
}).describe('Links for retrieving more data from paged data sets')

export type PaginationInfoSchema = typeof PaginationInfoSchema.infer

export const AlertCollectionSchema = type({
  'title?': type('string').describe('A title describing the alert collection'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last time a change occurred to this collection'),
  'pagination?': PaginationInfoSchema,
})

export type AlertCollectionSchema = typeof AlertCollectionSchema.infer

export const JsonLdContextSchema = type('unknown[]').or(type({}))

export type JsonLdContextSchema = typeof JsonLdContextSchema.infer

export const GeoJsonCoordinateSchema = type('number[]')
  .and(type('unknown[] >= 2'))
  .describe(
    'A GeoJSON coordinate. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonCoordinateSchema = typeof GeoJsonCoordinateSchema.infer

export const GeoJsonBoundingBoxSchema = type('number[]')
  .and(type('unknown[] >= 4'))
  .describe(
    'A GeoJSON bounding box. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonBoundingBoxSchema = typeof GeoJsonBoundingBoxSchema.infer

export const GeoJsonLineStringSchema = type(type(GeoJsonCoordinateSchema).array())
  .and(type('unknown[] >= 2'))
  .describe(
    'A GeoJSON line string. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonLineStringSchema = typeof GeoJsonLineStringSchema.infer

export const GeoJsonPolygonSchema = type(
  type(type(GeoJsonCoordinateSchema).array()).and(type('unknown[] >= 4')),
)
  .array()
  .describe(
    'A GeoJSON polygon. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonPolygonSchema = typeof GeoJsonPolygonSchema.infer

export const GeoJsonGeometrySchema = type(
  type(
    type(
      type(
        type(
          type(
            type({
              type: "'Point'",
              coordinates: GeoJsonCoordinateSchema,
              'bbox?': GeoJsonBoundingBoxSchema,
            }),
          ).or(
            type({
              type: "'LineString'",
              coordinates: GeoJsonLineStringSchema,
              'bbox?': GeoJsonBoundingBoxSchema,
            }),
          ),
        ).or(
          type({
            type: "'Polygon'",
            coordinates: GeoJsonPolygonSchema,
            'bbox?': GeoJsonBoundingBoxSchema,
          }),
        ),
      ).or(
        type({
          type: "'MultiPoint'",
          coordinates: type(GeoJsonCoordinateSchema).array(),
          'bbox?': GeoJsonBoundingBoxSchema,
        }),
      ),
    ).or(
      type({
        type: "'MultiLineString'",
        coordinates: type(GeoJsonLineStringSchema).array(),
        'bbox?': GeoJsonBoundingBoxSchema,
      }),
    ),
  ).or(
    type({
      type: "'MultiPolygon'",
      coordinates: type(GeoJsonPolygonSchema).array(),
      'bbox?': GeoJsonBoundingBoxSchema,
    }),
  ),
)
  .or('null')
  .describe(
    'A GeoJSON geometry object. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
  )

export type GeoJsonGeometrySchema = typeof GeoJsonGeometrySchema.infer

export const GeoJsonFeatureSchema = type({
  '@context?': JsonLdContextSchema,
  'id?': 'string.url',
  type: "'Feature'",
  geometry: GeoJsonGeometrySchema,
  properties: type({}),
  '+': 'reject',
}).describe(
  'A GeoJSON feature. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
)

export type GeoJsonFeatureSchema = typeof GeoJsonFeatureSchema.infer

export const GeoJsonFeatureCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  type: "'FeatureCollection'",
  features: type(GeoJsonFeatureSchema).array(),
}).describe(
  'A GeoJSON feature collection. Please refer to IETF RFC 7946 for information on the GeoJSON format.',
)

export type GeoJsonFeatureCollectionSchema = typeof GeoJsonFeatureCollectionSchema.infer

export const ActiveAlertCollectionGeoJsonSchema = type(
  type(GeoJsonFeatureCollectionSchema).and(
    type({ 'features?': type(type({ 'properties?': AlertSchema })).array() }),
  ),
).and(ActiveAlertCollectionSchema)

export type ActiveAlertCollectionGeoJsonSchema = typeof ActiveAlertCollectionGeoJsonSchema.infer

export const AlertCollectionGeoJsonSchema = type(
  type(GeoJsonFeatureCollectionSchema).and(
    type({ 'features?': type(type({ 'properties?': AlertSchema })).array() }),
  ),
).and(AlertCollectionSchema)

export type AlertCollectionGeoJsonSchema = typeof AlertCollectionGeoJsonSchema.infer

export const ActiveAlertCollectionJsonLdSchema = type(ActiveAlertCollectionSchema).and(
  type({ '@context?': JsonLdContextSchema, '@graph?': type(AlertSchema).array() }),
)

export type ActiveAlertCollectionJsonLdSchema = typeof ActiveAlertCollectionJsonLdSchema.infer

export const AlertCollectionJsonLdSchema = type(AlertCollectionSchema).and(
  type({ '@context?': JsonLdContextSchema, '@graph?': type(AlertSchema).array() }),
)

export type AlertCollectionJsonLdSchema = typeof AlertCollectionJsonLdSchema.infer

export const AlertCapSchema = type({})

export type AlertCapSchema = typeof AlertCapSchema.infer

export const AlertGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': AlertSchema }),
)

export type AlertGeoJsonSchema = typeof AlertGeoJsonSchema.infer

export const AlertJsonLdSchema = type({ '@graph?': type(AlertSchema).array() })

export type AlertJsonLdSchema = typeof AlertJsonLdSchema.infer

export const AlertXMLParameterSchema = type({ 'valueName?': 'string', 'value?': 'string' })

export type AlertXMLParameterSchema = typeof AlertXMLParameterSchema.infer

export const AlertAtomEntrySchema = type({
  'id?': 'string',
  'updated?': 'string',
  'published?': 'string',
  'author?': type({ 'name?': 'string' }),
  'summary?': 'string',
  'event?': 'string',
  'sent?': 'string',
  'effective?': 'string',
  'expires?': 'string',
  'status?': 'string',
  'msgType?': 'string',
  'category?': 'string',
  'urgency?': 'string',
  'severity?': 'string',
  'certainty?': 'string',
  'areaDesc?': 'string',
  'polygon?': 'string',
  'geocode?': type(AlertXMLParameterSchema).array(),
  'parameter?': type(AlertXMLParameterSchema).array(),
}).describe('An alert entry in an Atom feed')

export type AlertAtomEntrySchema = typeof AlertAtomEntrySchema.infer

export const AlertAtomFeedSchema = type({
  'id?': 'string',
  'generator?': 'string',
  'updated?': 'string',
  'author?': type({ 'name?': 'string' }),
  'title?': 'string',
  'entry?': type(AlertAtomEntrySchema).array(),
}).describe('An alert feed in Atom format')

export type AlertAtomFeedSchema = typeof AlertAtomFeedSchema.infer

export const StateTerritoryCodeSchema = type.enumerated(
  'AL',
  'AK',
  'AS',
  'AR',
  'AZ',
  'CA',
  'CO',
  'CT',
  'DE',
  'DC',
  'FL',
  'GA',
  'GU',
  'HI',
  'ID',
  'IL',
  'IN',
  'IA',
  'KS',
  'KY',
  'LA',
  'ME',
  'MD',
  'MA',
  'MI',
  'MN',
  'MS',
  'MO',
  'MT',
  'NE',
  'NV',
  'NH',
  'NJ',
  'NM',
  'NY',
  'NC',
  'ND',
  'OH',
  'OK',
  'OR',
  'PA',
  'PR',
  'RI',
  'SC',
  'SD',
  'TN',
  'TX',
  'UT',
  'VT',
  'VI',
  'VA',
  'WA',
  'WV',
  'WI',
  'WY',
  'MP',
  'PW',
  'FM',
  'MH',
)

export type StateTerritoryCodeSchema = typeof StateTerritoryCodeSchema.infer

export const MarineAreaCodeSchema = type(
  "'AM' | 'AN' | 'GM' | 'LC' | 'LE' | 'LH' | 'LM' | 'LO' | 'LS' | 'PH' | 'PK' | 'PM' | 'PS' | 'PZ' | 'SL'",
).describe(
  'Marine area code as defined in NWS Directive 10-302:\n* AM: Western North Atlantic Ocean and along U.S. East Coast south of Currituck Beach Light NC following the coastline into Gulf of Mexico to Ocean Reef FL including the Caribbean\n* AN: Western North Atlantic Ocean and along U.S. East Coast from Canadian border south to Currituck Beach Light NC\n* GM: Gulf of Mexico and along the U.S. Gulf Coast from the Mexican border to Ocean Reef FL\n* LC: Lake St. Clair\n* LE: Lake Erie\n* LH: Lake Huron\n* LM: Lake Michigan\n* LO: Lake Ontario\n* LS: Lake Superior\n* PH: Central Pacific Ocean including Hawaiian waters\n* PK: North Pacific Ocean near Alaska and along Alaska coastline including the Bering Sea and the Gulf of Alaska\n* PM: Western Pacific Ocean including Mariana Island waters\n* PS: South Central Pacific Ocean including American Samoa waters\n* PZ: Eastern North Pacific Ocean and along U.S. West Coast from Canadian border to Mexican border\n* SL: St. Lawrence River above St. Regis\n',
)

export type MarineAreaCodeSchema = typeof MarineAreaCodeSchema.infer

export const AreaCodeSchema = type(StateTerritoryCodeSchema)
  .or(MarineAreaCodeSchema)
  .describe('State/territory codes and marine area codes')

export type AreaCodeSchema = typeof AreaCodeSchema.infer

export const AstronomicalDataSchema = type({
  'sunrise?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The timestamp of sunrise, defined as when the sun angle is 90°35' from vertical.\n"),
  'sunset?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe("The timestamp of sunset, defined as when the sun angle is 90°35' from vertical.\n"),
  'transit?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('The timestamp when the sun reaches its zenith.\n'),
  'civilTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of civil twilight, defined as when the sun angle is 96° from vertical. This is the beginning of civil dawn and lasts until sunrise.\n',
    ),
  'civilTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of civil twilight, defined as when the sun angle is 96° from vertical. This is the end of civil dusk, which begins at sunset.\n',
    ),
  'nauticalTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of nautical twilight, defined as when the sun angle is 102° from vertical. This is the beginning of nautical dawn and lasts until the civil dawn.\n',
    ),
  'nauticalTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of nautical twilight, defined as when the sun angle is 102° from vertical. This is the end of nautical dusk, which begins at the end of civil twilight.\n',
    ),
  'astronomicalTwilightBegin?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the onset of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the beginning of astronomical dawn and lasts until the nautical dawn.\n',
    ),
  'astronomicalTwilightEnd?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe(
      'The timestamp of the end of astronomical twilight, defined as when the sun angle is 108° from vertical. This is the end of astronomical dusk, which begins at the end of nautical twilight.\n',
    ),
}).describe('An object representing sunrise, sunset, and twilight information for a location.\n')

export type AstronomicalDataSchema = typeof AstronomicalDataSchema.infer

export const ATSUIdentifierSchema = type('string')
  .and(/^[A-Z]{3,4}$/)
  .describe('ATSU Identifier')

export type ATSUIdentifierSchema = typeof ATSUIdentifierSchema.infer

export const BinaryFileSchema = type('File')

export type BinaryFileSchema = typeof BinaryFileSchema.infer

export const NWSCenterWeatherServiceUnitIdSchema = type
  .enumerated(
    'ZAB',
    'ZAN',
    'ZAU',
    'ZBW',
    'ZDC',
    'ZDV',
    'ZFA',
    'ZFW',
    'ZHU',
    'ZID',
    'ZJX',
    'ZKC',
    'ZLA',
    'ZLC',
    'ZMA',
    'ZME',
    'ZMP',
    'ZNY',
    'ZOA',
    'ZOB',
    'ZSE',
    'ZTL',
  )
  .describe('Three-letter identifier for a Center Weather Service Unit (CWSU).')

export type NWSCenterWeatherServiceUnitIdSchema = typeof NWSCenterWeatherServiceUnitIdSchema.infer

export const CenterWeatherAdvisorySchema = type({
  'id?': 'string',
  'issueTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'cwsu?': NWSCenterWeatherServiceUnitIdSchema,
  'sequence?': 'number.integer >= 101',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'observedProperty?': 'string',
  'text?': 'string',
  '+': 'reject',
})

export type CenterWeatherAdvisorySchema = typeof CenterWeatherAdvisorySchema.infer

export const CenterWeatherAdvisoryCollectionGeoJsonSchema = type(
  GeoJsonFeatureCollectionSchema,
).and(type({ 'features?': type(type({ 'properties?': CenterWeatherAdvisorySchema })).array() }))

export type CenterWeatherAdvisoryCollectionGeoJsonSchema =
  typeof CenterWeatherAdvisoryCollectionGeoJsonSchema.infer

export const CenterWeatherAdvisoryGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': CenterWeatherAdvisorySchema }),
)

export type CenterWeatherAdvisoryGeoJsonSchema = typeof CenterWeatherAdvisoryGeoJsonSchema.infer

export const OfficeSchema = type({
  '@context?': JsonLdContextSchema,
  '@type?': "'GovernmentOrganization'",
  '@id?': 'string.url',
  'id?': 'string',
  'name?': 'string',
  'address?': type({
    '@type?': "'PostalAddress'",
    'streetAddress?': 'string',
    'addressLocality?': 'string',
    'addressRegion?': 'string',
    'postalCode?': 'string',
    '+': 'reject',
  }),
  'telephone?': 'string',
  'faxNumber?': 'string',
  'email?': 'string',
  'sameAs?': 'string.url',
  'nwsRegion?': 'string',
  'parentOrganization?': 'string.url',
  'responsibleCounties?': 'string.url[]',
  'responsibleForecastZones?': 'string.url[]',
  'responsibleFireZones?': 'string.url[]',
  'approvedObservationStations?': 'string.url[]',
  '+': 'reject',
})

export type OfficeSchema = typeof OfficeSchema.infer

export const CenterWeatherServiceUnitJsonLdSchema = OfficeSchema

export type CenterWeatherServiceUnitJsonLdSchema = typeof CenterWeatherServiceUnitJsonLdSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date (in YYYY-MM-DD format).')

export type DateSchema = typeof DateSchema.infer

export const GeometryStringSchema = type('string | null').describe(
  'A geometry represented in Well-Known Text (WKT) format.',
)

export type GeometryStringSchema = typeof GeometryStringSchema.infer

export const ISO8601IntervalSchema = type(
  type(
    type('string').and(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  ).or(
    type('string').and(
      /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)\/P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/,
    ),
  ),
)
  .or(
    type('string').and(
      /^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?\/(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:?\d{2}?)|NOW)$/,
    ),
  )
  .describe(
    'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
  )

export type ISO8601IntervalSchema = typeof ISO8601IntervalSchema.infer

export const UnitOfMeasureSchema = type('string')
  .and(/^((wmo|uc|wmoUnit|nwsUnit):)?.*$/)
  .describe(
    'A string denoting a unit of measure, expressed in the format "{unit}" or "{namespace}:{unit}".\nUnits with the namespace "wmo" or "wmoUnit" are defined in the World Meteorological Organization Codes Registry at http://codes.wmo.int/common/unit and should be canonically resolvable to http://codes.wmo.int/common/unit/{unit}.\nUnits with the namespace "nwsUnit" are currently custom and do not align to any standard.\nUnits with no namespace or the namespace "uc" are compliant with the Unified Code for Units of Measure syntax defined at https://unitsofmeasure.org/. This also aligns with recent versions of the Geographic Markup Language (GML) standard, the IWXXM standard, and OGC Observations and Measurements v2.0 (ISO/DIS 19156).\nNamespaced units are considered deprecated. We will be aligning API to use the same standards as GML/IWXXM in the future.\n',
  )

export type UnitOfMeasureSchema = typeof UnitOfMeasureSchema.infer

export const QuantitativeValueSchema = type({
  'value?': type('number | null').describe('A measured value'),
  'maxValue?': type('number').describe('The maximum value of a range of measured values'),
  'minValue?': type('number').describe('The minimum value of a range of measured values'),
  'unitCode?': UnitOfMeasureSchema,
  'qualityControl?': type("'Z' | 'C' | 'S' | 'V' | 'X' | 'Q' | 'G' | 'B' | 'T'").describe(
    'For values in observation records, the quality control flag from the MADIS system. The definitions of these flags can be found at https://madis.ncep.noaa.gov/madis_sfc_qc_notes.shtml\n',
  ),
  '+': 'reject',
}).describe(
  'A structured value representing a measurement and its unit of measure. This object is a slightly modified version of the schema.org definition at https://schema.org/QuantitativeValue\n',
)

export type QuantitativeValueSchema = typeof QuantitativeValueSchema.infer

export const GridpointQuantitativeValueLayerSchema = type({
  'uom?': UnitOfMeasureSchema,
  values: type(
    type({ validTime: ISO8601IntervalSchema, value: 'number | null', '+': 'reject' }),
  ).array(),
}).describe(
  'A gridpoint layer consisting of quantitative values (numeric values with associated units of measure).\n',
)

export type GridpointQuantitativeValueLayerSchema =
  typeof GridpointQuantitativeValueLayerSchema.infer

export const GridpointSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Gridpoint'",
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'forecastOffice?': 'string.url',
  'gridId?': 'string',
  'gridX?': 'number.integer >= 0',
  'gridY?': 'number.integer >= 0',
  'weather?': type({
    values: type(
      type({
        validTime: ISO8601IntervalSchema,
        value: type(
          type({
            coverage: type(
              "'areas' | 'brief' | 'chance' | 'definite' | 'few' | 'frequent' | 'intermittent' | 'isolated' | 'likely' | 'numerous' | 'occasional' | 'patchy' | 'periods' | 'scattered' | 'slight_chance' | 'widespread'",
            ).or('null'),
            weather: type(
              type.enumerated(
                'blowing_dust',
                'blowing_sand',
                'blowing_snow',
                'drizzle',
                'fog',
                'freezing_fog',
                'freezing_drizzle',
                'freezing_rain',
                'freezing_spray',
                'frost',
                'hail',
                'haze',
                'ice_crystals',
                'ice_fog',
                'rain',
                'rain_showers',
                'sleet',
                'smoke',
                'snow',
                'snow_showers',
                'thunderstorms',
                'volcanic_ash',
                'water_spouts',
              ),
            ).or('null'),
            intensity: "'very_light' | 'light' | 'moderate' | 'heavy' | null",
            visibility: QuantitativeValueSchema,
            attributes: type(
              "'damaging_wind' | 'dry_thunderstorms' | 'flooding' | 'gusty_wind' | 'heavy_rain' | 'large_hail' | 'small_hail' | 'tornadoes'",
            ).array(),
            '+': 'reject',
          }).describe('A value object representing expected weather phenomena.'),
        ).array(),
        '+': 'reject',
      }),
    ).array(),
  }),
  'hazards?': type({
    values: type(
      type({
        validTime: ISO8601IntervalSchema,
        value: type(
          type({
            phenomenon: type('string')
              .and(/^\w{2}$/)
              .describe(
                'Hazard code. This value will correspond to a P-VTEC phenomenon code as defined in NWS Directive 10-1703.\n',
              ),
            significance: type('string')
              .and(/^\w$/)
              .describe(
                'Significance code. This value will correspond to a P-VTEC significance code as defined in NWS Directive 10-1703.\nThis will most frequently be "A" for a watch or "Y" for an advisory.\n',
              ),
            event_number: type('number.integer | null').describe(
              'Event number. If this hazard refers to a national or regional center product (such as a Storm Prediction Center convective watch), this value will be the sequence number of that product.\n',
            ),
          }).describe('A value object representing an expected hazard.'),
        ).array(),
        '+': 'reject',
      }),
    ).array(),
  }),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        [
          '@context',
          'geometry',
          '@id',
          '@type',
          'updateTime',
          'validTimes',
          'elevation',
          'forecastOffice',
          'gridId',
          'gridX',
          'gridY',
          'weather',
          'hazards',
        ].includes(key) || GridpointQuantitativeValueLayerSchema.allows(value),
    ),
  )
  .describe(
    'Raw forecast data for a 2.5km grid square.\nThis is a list of all potential data layers that may appear. Some layers may not be present in all areas.\n* temperature\n* dewpoint\n* maxTemperature\n* minTemperature\n* relativeHumidity\n* apparentTemperature\n* heatIndex\n* windChill\n* wetBulbGlobeTemperature\n* skyCover\n* windDirection\n* windSpeed\n* windGust\n* weather\n* hazards: Watch and advisory products in effect\n* heatRisk\n* probabilityOfPrecipitation\n* quantitativePrecipitation\n* iceAccumulation\n* snowfallAmount\n* snowLevel\n* ceilingHeight\n* visibility\n* transportWindSpeed\n* transportWindDirection\n* mixingHeight\n* hainesIndex\n* lightningActivityLevel\n* twentyFootWindSpeed\n* twentyFootWindDirection\n* waveHeight\n* wavePeriod\n* waveDirection\n* primarySwellHeight\n* primarySwellDirection\n* secondarySwellHeight\n* secondarySwellDirection\n* wavePeriod2\n* windWaveHeight\n* dispersionIndex\n* pressure: Barometric pressure\n* probabilityOfTropicalStormWinds\n* probabilityOfHurricaneWinds\n* potentialOf15mphWinds\n* potentialOf25mphWinds\n* potentialOf35mphWinds\n* potentialOf45mphWinds\n* potentialOf20mphWindGusts\n* potentialOf30mphWindGusts\n* potentialOf40mphWindGusts\n* potentialOf50mphWindGusts\n* potentialOf60mphWindGusts\n* grasslandFireDangerIndex\n* probabilityOfThunder\n* davisStabilityIndex\n* atmosphericDispersionIndex\n* lowVisibilityOccurrenceRiskIndex\n* stability\n* redFlagThreatIndex\n',
  )

export type GridpointSchema = typeof GridpointSchema.infer

export const GridpointGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': GridpointSchema }),
)

export type GridpointGeoJsonSchema = typeof GridpointGeoJsonSchema.infer

export const GridpointJsonLdSchema = GridpointSchema

export type GridpointJsonLdSchema = typeof GridpointJsonLdSchema.infer

export const GridpointForecastUnitsSchema = type("'us' | 'si'").describe(
  'Denotes the units used in the textual portions of the forecast.',
)

export type GridpointForecastUnitsSchema = typeof GridpointForecastUnitsSchema.infer

export const Gridpoint12hForecastPeriodSchema = type({
  'number?': type('number.integer >= 1').describe('Sequential period number.'),
  'name?': type('string').describe(
    'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting time that this forecast period is valid for.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ending time that this forecast period is valid for.'),
  'isDaytime?': type('boolean').describe('Indicates whether this period is daytime or nighttime.'),
  'temperature?': type(QuantitativeValueSchema)
    .or('number.integer')
    .describe(
      'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
    ),
  'temperatureUnit?': type("'F' | 'C'").describe(
    'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
  ),
  'temperatureTrend?': type("'rising' | 'falling' | null").describe(
    'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
  ),
  'probabilityOfPrecipitation?': QuantitativeValueSchema.describe(
    'Probability of precipitation for the period.',
  ),
  'windSpeed?': type(QuantitativeValueSchema)
    .or('string')
    .describe(
      'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windGust?': type(type(QuantitativeValueSchema).or('string'))
    .or('null')
    .describe(
      'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windDirection?': type(
    "'N' | 'NNE' | 'NE' | 'ENE' | 'E' | 'ESE' | 'SE' | 'SSE' | 'S' | 'SSW' | 'SW' | 'WSW' | 'W' | 'WNW' | 'NW' | 'NNW'",
  ).describe('The prevailing direction of the wind for the period, using a 16-point compass.'),
  'icon?': type('string.url').describe('A link to an icon representing the forecast summary.'),
  'shortForecast?': type('string').describe('A brief textual forecast summary for the period.'),
  'detailedForecast?': type('string').describe('A detailed textual forecast for the period.'),
  '+': 'reject',
}).describe(
  'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
)

export type Gridpoint12hForecastPeriodSchema = typeof Gridpoint12hForecastPeriodSchema.infer

export const Gridpoint12hForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'units?': GridpointForecastUnitsSchema,
  'forecastGenerator?': type('string').describe(
    'The internal generator class used to create the forecast text (used for NWS debugging).',
  ),
  'generatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this forecast data was generated.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update time of the data this forecast was generated from.'),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'periods?': type(Gridpoint12hForecastPeriodSchema)
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('A multi-day forecast for a 2.5km grid square.')

export type Gridpoint12hForecastSchema = typeof Gridpoint12hForecastSchema.infer

export const GridpointHourlyForecastPeriodSchema = type({
  'number?': type('number.integer >= 1').describe('Sequential period number.'),
  'name?': type('string').describe(
    'A textual identifier for the period. This value will not be present for hourly forecasts.\n',
  ),
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The starting time that this forecast period is valid for.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The ending time that this forecast period is valid for.'),
  'isDaytime?': type('boolean').describe('Indicates whether this period is daytime or nighttime.'),
  'temperature?': type(QuantitativeValueSchema)
    .or('number.integer')
    .describe(
      'High/low temperature for the period, depending on whether the period is day or night.\nThis property as an integer value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
    ),
  'temperatureUnit?': type("'F' | 'C'").describe(
    'The unit of the temperature value (Fahrenheit or Celsius).\nThis property is deprecated. Future versions will indicate the unit within the quantitative value object for the temperature property. To make use of the future standard format now, set the "forecast_temperature_qv" feature flag on the request.\n',
  ),
  'temperatureTrend?': type("'rising' | 'falling' | null").describe(
    'If not null, indicates a non-diurnal temperature trend for the period (either rising temperature overnight, or falling temperature during the day)\n',
  ),
  'probabilityOfPrecipitation?': QuantitativeValueSchema.describe(
    'Probability of precipitation for the period.',
  ),
  'dewpoint?': QuantitativeValueSchema.describe('Dewpoint. Only provided in hourly forecasts.\n'),
  'relativeHumidity?': QuantitativeValueSchema.describe(
    'Relative humidity. Only provided in hourly forecasts.\n',
  ),
  'windSpeed?': type(QuantitativeValueSchema)
    .or('string')
    .describe(
      'Wind speed for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windGust?': type(type(QuantitativeValueSchema).or('string'))
    .or('null')
    .describe(
      'Peak wind gust for the period.\nThis property as an string value is deprecated. Future versions will express this value as a quantitative value object. To make use of the future standard format now, set the "forecast_wind_speed_qv" feature flag on the request.\n',
    ),
  'windDirection?': type(
    "'N' | 'NNE' | 'NE' | 'ENE' | 'E' | 'ESE' | 'SE' | 'SSE' | 'S' | 'SSW' | 'SW' | 'WSW' | 'W' | 'WNW' | 'NW' | 'NNW'",
  ).describe('The prevailing direction of the wind for the period, using a 16-point compass.'),
  'icon?': type('string.url').describe('A link to an icon representing the forecast summary.'),
  'shortForecast?': type('string').describe('A brief textual forecast summary for the period.'),
  'detailedForecast?': type('string').describe('A detailed textual forecast for the period.'),
  '+': 'reject',
}).describe(
  'An object containing forecast information for a specific time period (generally 12-hour or 1-hour).\n',
)

export type GridpointHourlyForecastPeriodSchema = typeof GridpointHourlyForecastPeriodSchema.infer

export const GridpointHourlyForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'units?': GridpointForecastUnitsSchema,
  'forecastGenerator?': type('string').describe(
    'The internal generator class used to create the forecast text (used for NWS debugging).',
  ),
  'generatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this forecast data was generated.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The last update time of the data this forecast was generated from.'),
  'validTimes?': ISO8601IntervalSchema,
  'elevation?': QuantitativeValueSchema,
  'periods?': type(GridpointHourlyForecastPeriodSchema)
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('An hourly forecast for a 2.5km grid square.')

export type GridpointHourlyForecastSchema = typeof GridpointHourlyForecastSchema.infer

export const Gridpoint12hForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': Gridpoint12hForecastSchema }),
)

export type Gridpoint12hForecastGeoJsonSchema = typeof Gridpoint12hForecastGeoJsonSchema.infer

export const GridpointHourlyForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': GridpointHourlyForecastSchema }),
)

export type GridpointHourlyForecastGeoJsonSchema = typeof GridpointHourlyForecastGeoJsonSchema.infer

export const Gridpoint12hForecastJsonLdSchema = type(Gridpoint12hForecastSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type Gridpoint12hForecastJsonLdSchema = typeof Gridpoint12hForecastJsonLdSchema.infer

export const GridpointHourlyForecastJsonLdSchema = type(GridpointHourlyForecastSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type GridpointHourlyForecastJsonLdSchema = typeof GridpointHourlyForecastJsonLdSchema.infer

export const ISO8601DurationSchema = type('string')
  .and(/^P(\d+Y)?(\d+M)?(\d+D)?(T(\d+H)?(\d+M)?(\d+S)?)?$/)
  .describe('A time duration in ISO 8601 format.')

export type ISO8601DurationSchema = typeof ISO8601DurationSchema.infer

export const LandRegionCodeSchema = type("'AR' | 'CR' | 'ER' | 'PR' | 'SR' | 'WR'").describe(
  'Land region code. These correspond to the six NWS regional headquarters:\n* AR: Alaska Region\n* CR: Central Region\n* ER: Eastern Region\n* PR: Pacific Region\n* SR: Southern Region\n* WR: Western Region\n',
)

export type LandRegionCodeSchema = typeof LandRegionCodeSchema.infer

export const MarineRegionCodeSchema = type("'AL' | 'AT' | 'GL' | 'GM' | 'PA' | 'PI'").describe(
  'Marine region code. These are groups of marine areas combined.\n* AL: Alaska waters (PK)\n* AT: Atlantic Ocean (AM, AN)\n* GL: Great Lakes (LC, LE, LH, LM, LO, LS, SL)\n* GM: Gulf of Mexico (GM)\n* PA: Eastern Pacific Ocean and U.S. West Coast (PZ)\n* PI: Central and Western Pacific (PH, PM, PS)\n',
)

export type MarineRegionCodeSchema = typeof MarineRegionCodeSchema.infer

export const MetarPhenomenonSchema = type({
  intensity: "'light' | 'heavy' | null",
  modifier:
    "'patches' | 'blowing' | 'low_drifting' | 'freezing' | 'shallow' | 'partial' | 'showers' | null",
  weather: type.enumerated(
    'fog_mist',
    'dust_storm',
    'dust',
    'drizzle',
    'funnel_cloud',
    'fog',
    'smoke',
    'hail',
    'snow_pellets',
    'haze',
    'ice_crystals',
    'ice_pellets',
    'dust_whirls',
    'spray',
    'rain',
    'sand',
    'snow_grains',
    'snow',
    'squalls',
    'sand_storm',
    'thunderstorms',
    'unknown',
    'volcanic_ash',
  ),
  rawString: 'string',
  'inVicinity?': 'boolean',
  '+': 'reject',
}).describe('An object representing a decoded METAR phenomenon string.')

export type MetarPhenomenonSchema = typeof MetarPhenomenonSchema.infer

export const MetarSkyCoverageSchema = type("'OVC' | 'BKN' | 'SCT' | 'FEW' | 'SKC' | 'CLR' | 'VV'")

export type MetarSkyCoverageSchema = typeof MetarSkyCoverageSchema.infer

export const NWSConnectDocumentMetadataSchema = type({
  'id?': 'string.uuid',
  'startTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the document becomes active. ISO8601 datetime.'),
  'endTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time when the document becomes inactive. ISO8601 datetime.'),
  'updateTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the document was last updated. ISO8601 datetime.'),
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
    .describe('A short title.'),
  'description?': type('string').describe('A longer description and/or caption.'),
  'priority?': type('boolean').describe('An indicator that a weather story should be emphasized.'),
  'download?': type('string.url').describe('The URL of the media content for the weather story.'),
}).describe('Metadata for an NWS Connect document.')

export type NWSConnectDocumentMetadataSchema = typeof NWSConnectDocumentMetadataSchema.infer

export const NWSForecastOfficeIdSchema = type
  .enumerated(
    'AKQ',
    'ALY',
    'BGM',
    'BOX',
    'BTV',
    'BUF',
    'CAE',
    'CAR',
    'CHS',
    'CLE',
    'CTP',
    'GSP',
    'GYX',
    'ILM',
    'ILN',
    'LWX',
    'MHX',
    'OKX',
    'PBZ',
    'PHI',
    'RAH',
    'RLX',
    'RNK',
    'ABQ',
    'AMA',
    'BMX',
    'BRO',
    'CRP',
    'EPZ',
    'EWX',
    'FFC',
    'FWD',
    'HGX',
    'HUN',
    'JAN',
    'JAX',
    'KEY',
    'LCH',
    'LIX',
    'LUB',
    'LZK',
    'MAF',
    'MEG',
    'MFL',
    'MLB',
    'MOB',
    'MRX',
    'OHX',
    'OUN',
    'SHV',
    'SJT',
    'SJU',
    'TAE',
    'TBW',
    'TSA',
    'ABR',
    'APX',
    'ARX',
    'BIS',
    'BOU',
    'CYS',
    'DDC',
    'DLH',
    'DMX',
    'DTX',
    'DVN',
    'EAX',
    'FGF',
    'FSD',
    'GID',
    'GJT',
    'GLD',
    'GRB',
    'GRR',
    'ICT',
    'ILX',
    'IND',
    'IWX',
    'JKL',
    'LBF',
    'LMK',
    'LOT',
    'LSX',
    'MKX',
    'MPX',
    'MQT',
    'OAX',
    'PAH',
    'PUB',
    'RIW',
    'SGF',
    'TOP',
    'UNR',
    'BOI',
    'BYZ',
    'EKA',
    'FGZ',
    'GGW',
    'HNX',
    'LKN',
    'LOX',
    'MFR',
    'MSO',
    'MTR',
    'OTX',
    'PDT',
    'PIH',
    'PQR',
    'PSR',
    'REV',
    'SEW',
    'SGX',
    'SLC',
    'STO',
    'TFX',
    'TWC',
    'VEF',
    'AER',
    'AFC',
    'AFG',
    'AJK',
    'ALU',
    'GUM',
    'HPA',
    'HFO',
    'PPG',
    'PQE',
    'PQW',
    'STU',
    'NH1',
    'NH2',
    'ONA',
    'ONP',
  )
  .describe('Three-letter identifier for a NWS office.')

export type NWSForecastOfficeIdSchema = typeof NWSForecastOfficeIdSchema.infer

export const NWSNationalHQIdSchema = type("'NWS'").describe(
  'Three-letter identifier for NWS National HQ.',
)

export type NWSNationalHQIdSchema = typeof NWSNationalHQIdSchema.infer

export const NWSRegionalHQIdSchema = type("'ARH' | 'CRH' | 'ERH' | 'PRH' | 'SRH' | 'WRH'").describe(
  'Three-letter identifier for a NWS Regional HQ.',
)

export type NWSRegionalHQIdSchema = typeof NWSRegionalHQIdSchema.infer

export const NWSOfficeIdSchema = type(type(NWSForecastOfficeIdSchema).or(NWSRegionalHQIdSchema)).or(
  NWSNationalHQIdSchema,
)

export type NWSOfficeIdSchema = typeof NWSOfficeIdSchema.infer

export const NWSZoneTypeSchema = type(
  "'land' | 'marine' | 'forecast' | 'public' | 'coastal' | 'offshore' | 'fire' | 'county'",
)

export type NWSZoneTypeSchema = typeof NWSZoneTypeSchema.infer

export const ObservationSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:ObservationStation'",
  'elevation?': QuantitativeValueSchema,
  'station?': 'string.url',
  'stationId?': 'string',
  'stationName?': 'string',
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'rawMessage?': 'string',
  'textDescription?': 'string',
  'icon?': 'string.url | null',
  'presentWeather?': type(MetarPhenomenonSchema).array(),
  'temperature?': QuantitativeValueSchema,
  'dewpoint?': QuantitativeValueSchema,
  'windDirection?': QuantitativeValueSchema,
  'windSpeed?': QuantitativeValueSchema,
  'windGust?': QuantitativeValueSchema,
  'barometricPressure?': QuantitativeValueSchema,
  'seaLevelPressure?': QuantitativeValueSchema,
  'visibility?': QuantitativeValueSchema,
  'maxTemperatureLast24Hours?': QuantitativeValueSchema,
  'minTemperatureLast24Hours?': QuantitativeValueSchema,
  'precipitationLastHour?': QuantitativeValueSchema,
  'precipitationLast3Hours?': QuantitativeValueSchema,
  'precipitationLast6Hours?': QuantitativeValueSchema,
  'relativeHumidity?': QuantitativeValueSchema,
  'windChill?': QuantitativeValueSchema,
  'heatIndex?': QuantitativeValueSchema,
  'cloudLayers?': type(
    type(
      type({ base: QuantitativeValueSchema, amount: MetarSkyCoverageSchema, '+': 'reject' }),
    ).array(),
  ).or('null'),
  '+': 'reject',
})

export type ObservationSchema = typeof ObservationSchema.infer

export const ObservationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ObservationSchema }),
)

export type ObservationGeoJsonSchema = typeof ObservationGeoJsonSchema.infer

export const ObservationJsonLdSchema = ObservationSchema

export type ObservationJsonLdSchema = typeof ObservationJsonLdSchema.infer

export const ObservationCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({
    'features?': type(type({ 'properties?': ObservationSchema })).array(),
    'pagination?': PaginationInfoSchema,
  }),
)

export type ObservationCollectionGeoJsonSchema = typeof ObservationCollectionGeoJsonSchema.infer

export const ObservationCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ObservationSchema).array(),
  'pagination?': PaginationInfoSchema,
  '+': 'reject',
})

export type ObservationCollectionJsonLdSchema = typeof ObservationCollectionJsonLdSchema.infer

export const ObservationStationSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:ObservationStation'",
  'elevation?': QuantitativeValueSchema,
  'stationIdentifier?': 'string',
  'name?': 'string',
  'timeZone?': 'string',
  'provider?': type('string').describe(
    'The data provider for this station. E.g., "ASOS," "MesoWest," etc.',
  ),
  'subProvider?': type('string').describe(
    'The sub-provider of for this station. E.g., "FAA," "DOT," etc.',
  ),
  'forecast?': type('string.url').describe(
    'A link to the NWS public forecast zone containing this station.',
  ),
  'county?': type('string.url').describe('A link to the NWS county zone containing this station.'),
  'fireWeatherZone?': type('string.url').describe(
    'A link to the NWS fire weather forecast zone containing this station.',
  ),
  'distance?': QuantitativeValueSchema,
  'bearing?': QuantitativeValueSchema,
  '+': 'reject',
})

export type ObservationStationSchema = typeof ObservationStationSchema.infer

export const ObservationStationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ObservationStationSchema }),
)

export type ObservationStationGeoJsonSchema = typeof ObservationStationGeoJsonSchema.infer

export const ObservationStationJsonLdSchema = type(ObservationStationSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type ObservationStationJsonLdSchema = typeof ObservationStationJsonLdSchema.infer

export const ObservationStationCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({
    'features?': type(type({ 'properties?': ObservationStationSchema })).array(),
    'observationStations?': 'string.url[]',
    'pagination?': PaginationInfoSchema,
  }),
)

export type ObservationStationCollectionGeoJsonSchema =
  typeof ObservationStationCollectionGeoJsonSchema.infer

export const ObservationStationCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ObservationStationSchema).array(),
  'observationStations?': 'string.url[]',
  'pagination?': PaginationInfoSchema,
  '+': 'reject',
})

export type ObservationStationCollectionJsonLdSchema =
  typeof ObservationStationCollectionJsonLdSchema.infer

export const OfficeBriefingSchema = NWSConnectDocumentMetadataSchema

export type OfficeBriefingSchema = typeof OfficeBriefingSchema.infer

export const OfficeHeadlineSchema = type({
  '@context?': JsonLdContextSchema,
  '@id?': 'string.url',
  'id?': 'string',
  'office?': 'string.url',
  'important?': 'boolean',
  'issuanceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'link?': 'string.url',
  'name?': 'string',
  'title?': 'string',
  'summary?': 'string | null',
  'content?': 'string',
})

export type OfficeHeadlineSchema = typeof OfficeHeadlineSchema.infer

export const OfficeHeadlineCollectionSchema = type({
  '@context': JsonLdContextSchema,
  '@graph': type(OfficeHeadlineSchema).array(),
  '+': 'reject',
})

export type OfficeHeadlineCollectionSchema = typeof OfficeHeadlineCollectionSchema.infer

export const OfficeWeatherStorySchema = type(NWSConnectDocumentMetadataSchema).and(
  type({
    'altText?': type('string').describe(
      'Alternative text description of the content of the image for assistive technology.',
    ),
    'order?': type('number.integer >= 1 & number.integer <= 7').describe(
      'The order in which a weather story should be displayed. Unique for each object.',
    ),
  }),
)

export type OfficeWeatherStorySchema = typeof OfficeWeatherStorySchema.infer

export const OfficeWeatherStoryCollectionSchema = type(OfficeWeatherStorySchema).array()

export type OfficeWeatherStoryCollectionSchema = typeof OfficeWeatherStoryCollectionSchema.infer

export const RelativeLocationSchema = type({
  'city?': 'string',
  'state?': 'string',
  'distance?': QuantitativeValueSchema,
  'bearing?': QuantitativeValueSchema,
})

export type RelativeLocationSchema = typeof RelativeLocationSchema.infer

export const RelativeLocationGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': RelativeLocationSchema }),
)

export type RelativeLocationGeoJsonSchema = typeof RelativeLocationGeoJsonSchema.infer

export const RelativeLocationJsonLdSchema = type(RelativeLocationSchema).and(
  type({ geometry: GeometryStringSchema }),
)

export type RelativeLocationJsonLdSchema = typeof RelativeLocationJsonLdSchema.infer

export const PointSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Point'",
  'cwa?': NWSForecastOfficeIdSchema,
  'type?': type("'land' | 'marine'").describe('Whether the specific point is on land or marine'),
  'forecastOffice?': 'string.url',
  'gridId?': NWSForecastOfficeIdSchema,
  'gridX?': 'number.integer >= 0',
  'gridY?': 'number.integer >= 0',
  'forecast?': 'string.url',
  'forecastHourly?': 'string.url',
  'forecastGridData?': 'string.url',
  'observationStations?': 'string.url',
  'relativeLocation?': type(RelativeLocationGeoJsonSchema).or(RelativeLocationJsonLdSchema),
  'forecastZone?': 'string.url',
  'county?': 'string.url',
  'fireWeatherZone?': 'string.url',
  'timeZone?': 'string',
  'radarStation?': 'string',
  'astronomicalData?': AstronomicalDataSchema,
  'nwr?': type({
    'transmitter?': type('string | null').describe('Transmitter callsign'),
    'sameCode?': type('string').describe("The SAME code of this point's county"),
    'areaBroadcast?': type('string.url | null').describe(
      'A link to the area NWR broadcast from this transmitter',
    ),
    'pointBroadcast?': type('string.url | null').describe(
      'A link to the local NWR broadcast for this point',
    ),
  }).describe('NOAA Weather Radio metadata for this point'),
})

export type PointSchema = typeof PointSchema.infer

export const PointGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': PointSchema }),
)

export type PointGeoJsonSchema = typeof PointGeoJsonSchema.infer

export const PointJsonLdSchema = type(PointSchema).and(
  type({ '@context': JsonLdContextSchema, geometry: GeometryStringSchema }),
)

export type PointJsonLdSchema = typeof PointJsonLdSchema.infer

export const PointStringSchema = type('string').and(/^(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)$/)

export type PointStringSchema = typeof PointStringSchema.infer

export const ProblemDetailSchema = type({
  type: type('string.url').describe(
    'A URI reference (RFC 3986) that identifies the problem type. This is only an identifier and is not necessarily a resolvable URL.\n',
  ),
  title: type('string').describe('A short, human-readable summary of the problem type.'),
  status: type('number >= 100 & number <= 999').describe(
    'The HTTP status code (RFC 7231, Section 6) generated by the origin server for this occurrence of the problem.\n',
  ),
  detail: type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  instance: type('string.url').describe(
    'A URI reference (RFC 3986) that identifies the specific occurrence of the problem. This is only an identifier and is not necessarily a resolvable URL.\n',
  ),
  correlationId: type('string').describe(
    'A unique identifier for the request, used for NWS debugging purposes. Please include this identifier with any correspondence to help us investigate your issue.\n',
  ),
  '+': 'delete',
}).describe(
  'Detail about an error. This document conforms to RFC 7807 (Problem Details for HTTP APIs).',
)

export type ProblemDetailSchema = typeof ProblemDetailSchema.infer

export const RegionCodeSchema = type(LandRegionCodeSchema).or(MarineRegionCodeSchema)

export type RegionCodeSchema = typeof RegionCodeSchema.infer

export const SigmetSchema = type({
  'id?': 'string.url',
  'issueTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fir?': 'string | null',
  'atsu?': ATSUIdentifierSchema,
  'sequence?': 'string | null',
  'phenomenon?': 'string.url | null',
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  '+': 'reject',
})

export type SigmetSchema = typeof SigmetSchema.infer

export const SigmetGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': SigmetSchema }),
)

export type SigmetGeoJsonSchema = typeof SigmetGeoJsonSchema.infer

export const SigmetCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({ 'features?': type(SigmetGeoJsonSchema).array() }),
)

export type SigmetCollectionGeoJsonSchema = typeof SigmetCollectionGeoJsonSchema.infer

export const SigmetSequenceNumberSchema = type('string')

export type SigmetSequenceNumberSchema = typeof SigmetSequenceNumberSchema.infer

export const TextProductSchema = type({
  '@context?': JsonLdContextSchema,
  '@id?': 'string.url',
  'id?': 'string',
  'wmoCollectiveId?': 'string',
  'issuingOffice?': 'string',
  'issuanceTime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'productCode?': 'string',
  'productName?': 'string',
  'productText?': 'string',
  '+': 'reject',
})

export type TextProductSchema = typeof TextProductSchema.infer

export const TextProductCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(TextProductSchema).array(),
  '+': 'reject',
})

export type TextProductCollectionSchema = typeof TextProductCollectionSchema.infer

export const TextProductTypeCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(type({ productCode: 'string', productName: 'string', '+': 'reject' })).array(),
  '+': 'reject',
})

export type TextProductTypeCollectionSchema = typeof TextProductTypeCollectionSchema.infer

export const TextProductLocationCollectionSchema = type({
  '@context?': JsonLdContextSchema,
  'locations?': type({ '[string]': 'string | null' }),
  '+': 'reject',
})

export type TextProductLocationCollectionSchema = typeof TextProductLocationCollectionSchema.infer

export const TimeSchema = type('string')
  .and(/^([01][0-9]|2[0-3])[0-5][0-9]$/)
  .describe('A time (in HHMM format). This is always specified in UTC (Zulu) time.')

export type TimeSchema = typeof TimeSchema.infer

export const ZoneSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  '@id?': 'string.url',
  '@type?': "'wx:Zone'",
  'id?': NWSZoneIDSchema,
  'type?': NWSZoneTypeSchema,
  'name?': 'string',
  'effectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': type(type(StateTerritoryCodeSchema).or("''")).or('null'),
  'forecastOffice?': 'string.url',
  'gridIdentifier?': 'string',
  'awipsLocationIdentifier?': 'string',
  'cwa?': type(NWSForecastOfficeIdSchema).array(),
  'forecastOffices?': 'string.url[]',
  'timeZone?': 'string[]',
  'observationStations?': 'string.url[]',
  'radarStation?': 'string | null',
  '+': 'reject',
})

export type ZoneSchema = typeof ZoneSchema.infer

export const ZoneGeoJsonSchema = type(GeoJsonFeatureSchema).and(type({ 'properties?': ZoneSchema }))

export type ZoneGeoJsonSchema = typeof ZoneGeoJsonSchema.infer

export const ZoneJsonLdSchema = ZoneSchema

export type ZoneJsonLdSchema = typeof ZoneJsonLdSchema.infer

export const ZoneCollectionGeoJsonSchema = type(GeoJsonFeatureCollectionSchema).and(
  type({ 'features?': type(type({ 'properties?': ZoneSchema })).array() }),
)

export type ZoneCollectionGeoJsonSchema = typeof ZoneCollectionGeoJsonSchema.infer

export const ZoneCollectionJsonLdSchema = type({
  '@context?': JsonLdContextSchema,
  '@graph?': type(ZoneSchema).array(),
  '+': 'reject',
})

export type ZoneCollectionJsonLdSchema = typeof ZoneCollectionJsonLdSchema.infer

export const ZoneForecastSchema = type({
  '@context?': JsonLdContextSchema,
  'geometry?': GeometryStringSchema,
  'zone?': type('string.url').describe('An API link to the zone this forecast is for.'),
  'updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The time this zone forecast product was published.'),
  'periods?': type(
    type({
      number: type('number.integer').describe('A sequential identifier number.'),
      name: type('string').describe('A textual description of the period.'),
      detailedForecast: type('string').describe('A detailed textual forecast for the period.'),
      '+': 'reject',
    }),
  )
    .array()
    .describe('An array of forecast periods.'),
  '+': 'reject',
}).describe('An object representing a zone area forecast.')

export type ZoneForecastSchema = typeof ZoneForecastSchema.infer

export const ZoneForecastGeoJsonSchema = type(GeoJsonFeatureSchema).and(
  type({ 'properties?': ZoneForecastSchema }),
)

export type ZoneForecastGeoJsonSchema = typeof ZoneForecastGeoJsonSchema.infer

export const ZoneForecastJsonLdSchema = ZoneForecastSchema

export type ZoneForecastJsonLdSchema = typeof ZoneForecastJsonLdSchema.infer
