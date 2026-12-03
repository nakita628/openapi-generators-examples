import * as z from 'zod'

export const AccessDatesSchema = z
  .object({
    endApproximate: z
      .boolean()
      .default(false)
      .meta({
        description: 'Boolean flag to indicate whether or not the access end date is approximated',
        examples: ['yyyy-MM-ddThh-mm-ssZ'],
      })
      .exactOptional(),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Event's end access time", examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
    startApproximate: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the access start date is approximated',
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Event's start access time", examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
  })
  .meta({ description: "Event's Access Date" })

export type AccessDatesSchema = z.infer<typeof AccessDatesSchema>

export const AccessibilitySchema = z
  .object({ info: z.string().meta({ description: "Accessibility's information" }).exactOptional() })
  .meta({ description: 'Additional information for people who experience disabilities' })

export type AccessibilitySchema = z.infer<typeof AccessibilitySchema>

export const AddressSchema = z
  .object({
    line1: z.string().meta({ description: 'Address first line' }).exactOptional(),
    line2: z.string().meta({ description: 'Address second line' }).exactOptional(),
    line3: z.string().meta({ description: 'Address third line' }).exactOptional(),
  })
  .meta({ description: 'Address' })

export type AddressSchema = z.infer<typeof AddressSchema>

export const AreaSchema = z
  .object({ name: z.string().meta({ description: 'Name of the entity' }).exactOptional() })
  .meta({ description: 'Area' })

export type AreaSchema = z.infer<typeof AreaSchema>

export const LevelSchema = z.object({
  id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
  name: z.string().meta({ description: "The Name of the classification's level" }).exactOptional(),
})

export type LevelSchema = z.infer<typeof LevelSchema>

export const SegmentSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The Name of the classification's level" })
      .exactOptional(),
  })
  .meta({ description: 'Segment' })

export type SegmentSchema = z.infer<typeof SegmentSchema>

export const ClassificationSchema = z
  .object({
    genre: LevelSchema.exactOptional(),
    primary: z
      .boolean()
      .default(false)
      .meta({ description: "True if this is the entity's primary classification" })
      .exactOptional(),
    segment: SegmentSchema.exactOptional(),
    subGenre: LevelSchema.exactOptional(),
    subType: LevelSchema.exactOptional(),
    type: LevelSchema.exactOptional(),
  })
  .meta({ description: 'Classification' })

export type ClassificationSchema = z.infer<typeof ClassificationSchema>

export const ExternalLinkSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'An external link id is the unique identifier of a resource on a different domain or api',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'An external link url is a url that goes to a different domain or api' })
      .exactOptional(),
  })
  .meta({ description: 'ExternalLink' })

export type ExternalLinkSchema = z.infer<typeof ExternalLinkSchema>

export const ImageSchema = z
  .object({
    attribution: z.string().meta({ description: 'Attribution of the image' }).exactOptional(),
    fallback: z
      .boolean()
      .default(false)
      .meta({ description: "true if the image is not the event's image but a fallbak image" })
      .exactOptional(),
    height: z.int32().meta({ description: 'Height of the image' }).exactOptional(),
    ratio: z
      .enum(['16_9', '3_2', '4_3'])
      .meta({ description: 'Aspect ratio of the image' })
      .exactOptional(),
    url: z.string().meta({ description: 'Public URL of the image' }).exactOptional(),
    width: z.int32().meta({ description: 'Width of the image' }).exactOptional(),
  })
  .meta({ description: 'Image' })

export type ImageSchema = z.infer<typeof ImageSchema>

export const AttractionSchema = z
  .object({
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Attraction's classifications" })
      .exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    upcomingEvents: z
      .record(z.string(), z.int32())
      .meta({ description: 'number of upcoming events' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Attraction' })

export type AttractionSchema = z.infer<typeof AttractionSchema>

export const AttractionExtensionsSchema = z
  .object({})
  .meta({ description: "All Attraction's extensions" })

export type AttractionExtensionsSchema = z.infer<typeof AttractionExtensionsSchema>

export const AttributionSchema = z
  .object({
    licenceName: z.string().meta({ description: 'LicenceName' }).exactOptional(),
    licenceUrl: z.string().meta({ description: 'LicenceUrl' }).exactOptional(),
    sourceName: z.string().meta({ description: 'SourceName' }).exactOptional(),
    sourceUrl: z.string().meta({ description: 'SourceUrl' }).exactOptional(),
  })
  .meta({ description: 'Attribution' })

export type AttributionSchema = z.infer<typeof AttributionSchema>

export const AttributionsSchema = z
  .object({
    description: AttributionSchema.exactOptional(),
    descriptions: z
      .record(z.string(), AttributionSchema)
      .meta({ description: 'Attribution descriptions - multi-lingual fields' })
      .exactOptional(),
  })
  .meta({ description: 'Attributions' })

export type AttributionsSchema = z.infer<typeof AttributionsSchema>

export const DateTimeZoneSchema = z.object({
  fixed: z.boolean().default(false).exactOptional(),
  id: z.string().exactOptional(),
})

export type DateTimeZoneSchema = z.infer<typeof DateTimeZoneSchema>

export const ChronologySchema = z.object({ zone: DateTimeZoneSchema.exactOptional() })

export type ChronologySchema = z.infer<typeof ChronologySchema>

export const CitySchema = z
  .object({ name: z.string().meta({ description: 'Name of the entity' }).exactOptional() })
  .meta({ description: 'City' })

export type CitySchema = z.infer<typeof CitySchema>

export const CountrySchema = z
  .object({
    countryCode: z.string().meta({ description: 'Country code (ISO 3166)' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
  })
  .meta({ description: 'Country' })

export type CountrySchema = z.infer<typeof CountrySchema>

export const DurationFieldTypeSchema = z.object({ name: z.string().exactOptional() })

export type DurationFieldTypeSchema = z.infer<typeof DurationFieldTypeSchema>

export const DurationFieldSchema = z.object({
  name: z.string().exactOptional(),
  precise: z.boolean().default(false).exactOptional(),
  supported: z.boolean().default(false).exactOptional(),
  type: DurationFieldTypeSchema.exactOptional(),
  unitMillis: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .exactOptional(),
})

export type DurationFieldSchema = z.infer<typeof DurationFieldSchema>

export const DateTimeFieldTypeSchema = z.object({
  durationType: DurationFieldTypeSchema.exactOptional(),
  name: z.string().exactOptional(),
  rangeDurationType: DurationFieldTypeSchema.exactOptional(),
})

export type DateTimeFieldTypeSchema = z.infer<typeof DateTimeFieldTypeSchema>

export const DateTimeFieldSchema = z.object({
  durationField: DurationFieldSchema.exactOptional(),
  leapDurationField: DurationFieldSchema.exactOptional(),
  lenient: z.boolean().default(false).exactOptional(),
  maximumValue: z.int32().exactOptional(),
  minimumValue: z.int32().exactOptional(),
  name: z.string().exactOptional(),
  rangeDurationField: DurationFieldSchema.exactOptional(),
  supported: z.boolean().default(false).exactOptional(),
  type: DateTimeFieldTypeSchema.exactOptional(),
})

export type DateTimeFieldSchema = z.infer<typeof DateTimeFieldSchema>

export const DisplaySettingExtensionSchema = z
  .object({
    softLanding: z
      .boolean()
      .default(false)
      .meta({ description: "True the landing is Soft otherwise it's Comingled" })
      .exactOptional(),
  })
  .meta({ description: "Event's display settings extension" })

export type DisplaySettingExtensionSchema = z.infer<typeof DisplaySettingExtensionSchema>

export const DmaSchema = z
  .object({ id: z.int32().meta({ description: "DMS's id" }).exactOptional() })
  .meta({ description: 'DMA (Designated Market Area)' })

export type DmaSchema = z.infer<typeof DmaSchema>

export const LocalTimeSchema = z.object({
  chronology: ChronologySchema.exactOptional(),
  fieldTypes: z.array(DateTimeFieldTypeSchema).exactOptional(),
  fields: z.array(DateTimeFieldSchema).exactOptional(),
  hourOfDay: z.int32().exactOptional(),
  millisOfDay: z.int32().exactOptional(),
  millisOfSecond: z.int32().exactOptional(),
  minuteOfHour: z.int32().exactOptional(),
  secondOfMinute: z.int32().exactOptional(),
  values: z.array(z.int32()).exactOptional(),
})

export type LocalTimeSchema = z.infer<typeof LocalTimeSchema>

export const EndDatesSchema = z
  .object({
    approximate: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the end date is approximated' })
      .exactOptional(),
    dateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The event end date time', examples: ['yyyy-MM-ddThh-mm-ssZ'] })
      .exactOptional(),
    localDate: z.iso
      .date()
      .meta({ description: 'The event end date in local date', examples: ['yyyy-MM-dd'] })
      .exactOptional(),
    localTime: LocalTimeSchema.exactOptional(),
    noSpecificTime: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the event end time has no specific time',
      })
      .exactOptional(),
  })
  .meta({ description: "Event's End Dates" })

export type EndDatesSchema = z.infer<typeof EndDatesSchema>

export const EntityChangesSchema = z.object({
  changes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  newlyCreated: z.boolean().default(false).exactOptional(),
})

export type EntityChangesSchema = z.infer<typeof EntityChangesSchema>

export const StartDatesSchema = z
  .object({
    dateTBA: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start date is TBA' })
      .exactOptional(),
    dateTBD: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start date is TBD' })
      .exactOptional(),
    dateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The event start datetime', examples: ['yyyy-MM-ddThh:mm:ssZ'] })
      .exactOptional(),
    localDate: z.iso
      .date()
      .meta({ description: 'The event start date in local date', examples: ['yyyy-MM-dd'] })
      .exactOptional(),
    localTime: LocalTimeSchema.exactOptional(),
    noSpecificTime: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Boolean flag to indicate whether or not the event start time has no specific time',
      })
      .exactOptional(),
    timeTBA: z
      .boolean()
      .default(false)
      .meta({ description: 'Boolean flag to indicate whether or not the start time is TBA' })
      .exactOptional(),
  })
  .meta({ description: "Event's Start Dates" })

export type StartDatesSchema = z.infer<typeof StartDatesSchema>

export const EventStatusSchema = z
  .object({
    code: z
      .enum(['onsale', 'offsale', 'canceled', 'postponed', 'rescheduled'])
      .meta({ description: "The event's status code" })
      .exactOptional(),
  })
  .meta({ description: "Event's Status" })

export type EventStatusSchema = z.infer<typeof EventStatusSchema>

export const EventDatesSchema = z
  .object({
    access: AccessDatesSchema.exactOptional(),
    end: EndDatesSchema.exactOptional(),
    spanMultipleDays: z
      .boolean()
      .default(false)
      .meta({ description: 'Flag indicating if date spans of multiple days' })
      .exactOptional(),
    start: StartDatesSchema.exactOptional(),
    status: EventStatusSchema.exactOptional(),
    timezone: z.string().meta({ description: "Event's timezone" }).exactOptional(),
  })
  .meta({ description: "Event's Dates" })

export type EventDatesSchema = z.infer<typeof EventDatesSchema>

export const LocationSchema = z
  .object({
    latitude: z.number().meta({ description: 'Latitude' }).exactOptional(),
    longitude: z.number().meta({ description: 'Longitude' }).exactOptional(),
  })
  .meta({ description: 'Location' })

export type LocationSchema = z.infer<typeof LocationSchema>

export const OutletSchema = z
  .object({
    type: z.string().meta({ description: "Outlet's type" }).exactOptional(),
    url: z.string().meta({ description: "Outlet's url" }).exactOptional(),
  })
  .meta({ description: 'A selling point for tickets.' })

export type OutletSchema = z.infer<typeof OutletSchema>

export const StateSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    stateCode: z.string().meta({ description: 'State code' }).exactOptional(),
  })
  .meta({ description: 'State' })

export type StateSchema = z.infer<typeof StateSchema>

export const PlaceSchema = z
  .object({
    address: AddressSchema.exactOptional(),
    area: AreaSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    location: LocationSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code / zipcode of the place' })
      .exactOptional(),
    state: StateSchema.exactOptional(),
  })
  .meta({ description: 'Place' })

export type PlaceSchema = z.infer<typeof PlaceSchema>

export const PriceRangeSchema = z
  .object({
    currency: z.string().meta({ description: 'Currency' }).exactOptional(),
    max: z.number().meta({ description: 'Maximum price' }).exactOptional(),
    min: z.number().meta({ description: 'Minimum price' }).exactOptional(),
    type: z.literal('standard').meta({ description: 'Type of price' }).exactOptional(),
  })
  .meta({ description: 'PriceRange' })

export type PriceRangeSchema = z.infer<typeof PriceRangeSchema>

export const ProductSchema = z
  .object({
    id: z.string().meta({ description: "Product's primary id" }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    type: z.string().meta({ description: "Product's type" }).exactOptional(),
    url: z.string().meta({ description: "Product's url" }).exactOptional(),
  })
  .meta({ description: 'Product' })

export type ProductSchema = z.infer<typeof ProductSchema>

export const PromoterSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the promoter' }).exactOptional(),
    id: z.string().meta({ description: 'Id of the promoter' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the promoter' }).exactOptional(),
  })
  .meta({ description: 'Promoter' })

export type PromoterSchema = z.infer<typeof PromoterSchema>

export const PresaleSchema = z
  .object({
    description: z.string().meta({ description: 'Description of the presame' }).exactOptional(),
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Presale's end dates. The date and time when the presale will end" })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the presale' }).exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({ description: "Presale's start dates. The date and time when the presale will start" })
      .exactOptional(),
    url: z.string().meta({ description: 'Presale link URL' }).exactOptional(),
  })
  .meta({ description: "Event's Presale Info" })

export type PresaleSchema = z.infer<typeof PresaleSchema>

export const PublicSaleDatesSchema = z
  .object({
    endDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Public sale's end dates. The date and time when the public sale will end",
      })
      .exactOptional(),
    startDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: "Public sale's start dates. The date and time when the public sale will start",
      })
      .exactOptional(),
    startTBD: z
      .boolean()
      .default(false)
      .meta({ description: "True if the public sale's date is to be determined" })
      .exactOptional(),
  })
  .meta({ description: "Event's Public Onsales Dates" })

export type PublicSaleDatesSchema = z.infer<typeof PublicSaleDatesSchema>

export const EventSalesDatesSchema = z
  .object({
    presales: z
      .array(PresaleSchema)
      .meta({ description: 'Presale information on this event' })
      .exactOptional(),
    public: PublicSaleDatesSchema.exactOptional(),
  })
  .meta({ description: "Event's Sales Dates" })

export type EventSalesDatesSchema = z.infer<typeof EventSalesDatesSchema>

export const SeatMapSchema = z
  .object({ staticUrl: z.string().meta({ description: 'Static Seatmap Url' }).exactOptional() })
  .meta({ description: 'Seatmap' })

export type SeatMapSchema = z.infer<typeof SeatMapSchema>

export const EventSchema = z
  .object({
    accessibility: AccessibilitySchema.exactOptional(),
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    classifications: z
      .array(ClassificationSchema)
      .meta({ description: "Event's classifications" })
      .exactOptional(),
    dates: EventDatesSchema.exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    distance: z.number().exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    info: z.string().meta({ description: 'Any information related to the event' }).exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    outlets: z
      .array(OutletSchema)
      .meta({ description: 'Related outlets informations' })
      .exactOptional(),
    place: PlaceSchema.exactOptional(),
    pleaseNote: z.string().meta({ description: 'Any notes related to the event' }).exactOptional(),
    priceRanges: z
      .array(PriceRangeSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Price ranges of this event' })
      .exactOptional(),
    products: z
      .array(ProductSchema)
      .meta({ description: 'Related products informations' })
      .exactOptional(),
    promoter: PromoterSchema.exactOptional(),
    promoters: z.array(PromoterSchema).meta({ description: "Event's promoters" }).exactOptional(),
    sales: EventSalesDatesSchema.exactOptional(),
    seatmap: SeatMapSchema.exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    units: z.string().exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Event' })

export type EventSchema = z.infer<typeof EventSchema>

export const EventExtensionsSchema = z.object({}).meta({ description: "All Event's extensions" })

export type EventExtensionsSchema = z.infer<typeof EventExtensionsSchema>

export const EventImagesSchema = z
  .object({
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    type: z.literal('event').meta({ description: 'Type of the entity' }),
  })
  .meta({ description: 'This class defines an Event with only images view on the Discovery API' })

export type EventImagesSchema = z.infer<typeof EventImagesSchema>

export const ExtensionSchema = z.object({})

export type ExtensionSchema = z.infer<typeof ExtensionSchema>

export const GenreSchema = z
  .object({
    id: z.string().meta({ description: "The ID of the classification's level" }).exactOptional(),
    name: z
      .string()
      .meta({ description: "The Name of the classification's level" })
      .exactOptional(),
  })
  .meta({ description: 'Secondary Genre' })

export type GenreSchema = z.infer<typeof GenreSchema>

export const GeometrySchema = z.object({ location: LocationSchema.exactOptional() })

export type GeometrySchema = z.infer<typeof GeometrySchema>

export const GeocodeExtensionSchema = z.object({
  city: z.string().exactOptional(),
  country: z.string().exactOptional(),
  county: z.string().exactOptional(),
  formattedAddress: z.string().exactOptional(),
  geometry: GeometrySchema.exactOptional(),
  postalCode: z.string().exactOptional(),
  route: z.string().exactOptional(),
  state: z.string().exactOptional(),
  streetNumber: z.string().exactOptional(),
})

export type GeocodeExtensionSchema = z.infer<typeof GeocodeExtensionSchema>

export const GeolocationVenueExtensionsSchema = z
  .object({ geocode: GeocodeExtensionSchema.exactOptional() })
  .meta({ description: "Venue's geocode extension" })

export type GeolocationVenueExtensionsSchema = z.infer<typeof GeolocationVenueExtensionsSchema>

export const HostExtensionSchema = z.object({}).meta({ description: "Event's Host extension" })

export type HostExtensionSchema = z.infer<typeof HostExtensionSchema>

export const LocaleSchema = z.object({
  country: z.string().exactOptional(),
  displayCountry: z.string().exactOptional(),
  displayLanguage: z.string().exactOptional(),
  displayName: z.string().exactOptional(),
  displayScript: z.string().exactOptional(),
  displayVariant: z.string().exactOptional(),
  extensionKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  iso3Country: z.string().exactOptional(),
  iso3Language: z.string().exactOptional(),
  language: z.string().exactOptional(),
  script: z.string().exactOptional(),
  unicodeLocaleAttributes: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  unicodeLocaleKeys: z
    .array(z.string())
    .refine((val) => new Set(val).size === val.length)
    .exactOptional(),
  variant: z.string().exactOptional(),
})

export type LocaleSchema = z.infer<typeof LocaleSchema>

export const MarketSchema = z
  .object({ id: z.string().meta({ description: "Market's id" }).exactOptional() })
  .meta({ description: 'Market' })

export type MarketSchema = z.infer<typeof MarketSchema>

export const ParkingSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    url: z.string().meta({ description: 'Url to the web page of the parking' }).exactOptional(),
  })
  .meta({ description: 'Parking' })

export type ParkingSchema = z.infer<typeof ParkingSchema>

export const PublicVisibilitySchema = z
  .object({})
  .meta({
    description: 'The class defines the public visibility period on the Discovery/Publish API.',
  })

export type PublicVisibilitySchema = z.infer<typeof PublicVisibilitySchema>

export const RelationshipSchema = z
  .object({
    id: z.string().meta({ description: 'The ID of the related entity' }).exactOptional(),
    references: z
      .record(z.string(), z.string())
      .meta({
        description:
          'References of this relationship in another system. Reference is the exact same entity',
        examples: ['sourceName: id'],
      })
      .exactOptional(),
    source: z
      .string()
      .meta({ description: 'The source name of the related entity' })
      .exactOptional(),
    type: z
      .literal('duplicate')
      .meta({ description: 'The type of the relationship' })
      .exactOptional(),
  })
  .meta({ description: 'Relationship' })

export type RelationshipSchema = z.infer<typeof RelationshipSchema>

export const TwitterSchema = z
  .object({
    handle: z
      .literal('@a Twitter handle')
      .meta({ description: 'Twitter handle', examples: ['@a Twitter handle exampe'] })
      .exactOptional(),
    hashtags: z
      .array(z.string())
      .meta({
        description: 'Twitter hashtags',
        examples: ['#hashtag example #hashtag another example'],
      })
      .exactOptional(),
  })
  .meta({ description: 'Twitter data' })

export type TwitterSchema = z.infer<typeof TwitterSchema>

export const SocialSchema = z
  .object({ twitter: TwitterSchema.exactOptional() })
  .meta({ description: 'Social networks data' })

export type SocialSchema = z.infer<typeof SocialSchema>

export const SourceSchema = z.object({}).meta({ description: 'Source' })

export type SourceSchema = z.infer<typeof SourceSchema>

export const TatExtensionSchema = z
  .object({})
  .meta({ description: 'The Attraction Tool (TAT) extension' })

export type TatExtensionSchema = z.infer<typeof TatExtensionSchema>

export const TicketmasterAttractionExtensionsSchema = z
  .object({})
  .meta({ description: "Attraction's extension (ticketmaster source)" })

export type TicketmasterAttractionExtensionsSchema = z.infer<
  typeof TicketmasterAttractionExtensionsSchema
>

export const TicketmasterEventExtensionsSchema = z
  .object({ displaySettings: DisplaySettingExtensionSchema.exactOptional() })
  .meta({ description: "Event's extension (ticketmaster source)" })

export type TicketmasterEventExtensionsSchema = z.infer<typeof TicketmasterEventExtensionsSchema>

export const TicketmasterVenueExtensionsSchema = z
  .object({})
  .meta({ description: "Venue's extension (ticketmaster source)" })

export type TicketmasterVenueExtensionsSchema = z.infer<typeof TicketmasterVenueExtensionsSchema>

export const VenueBoxOfficeInfoSchema = z
  .object({
    acceptedPaymentDetail: z
      .string()
      .meta({ description: 'Venue box office accepted payment details' })
      .exactOptional(),
    openHoursDetail: z
      .string()
      .meta({ description: 'Venue box office opening hours' })
      .exactOptional(),
    phoneNumberDetail: z
      .string()
      .meta({ description: 'Venue box office phone number' })
      .exactOptional(),
    willCallDetail: z
      .string()
      .meta({ description: 'Venue box office will call details' })
      .exactOptional(),
  })
  .meta({ description: 'Venue box office information' })

export type VenueBoxOfficeInfoSchema = z.infer<typeof VenueBoxOfficeInfoSchema>

export const VenueGeneralInfoSchema = z
  .object({
    childRule: z.string().meta({ description: 'Venue children rule' }).exactOptional(),
    generalRule: z.string().meta({ description: 'Venue general rules' }).exactOptional(),
  })
  .meta({ description: 'Venue general information' })

export type VenueGeneralInfoSchema = z.infer<typeof VenueGeneralInfoSchema>

export const VenueSchema = z
  .object({
    accessibleSeatingDetail: z
      .string()
      .meta({ description: 'Venue accessible seating detail' })
      .exactOptional(),
    additionalInfo: z
      .string()
      .meta({ description: 'Additional information of the entity' })
      .exactOptional(),
    address: AddressSchema.exactOptional(),
    boxOfficeInfo: VenueBoxOfficeInfoSchema.exactOptional(),
    city: CitySchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    currency: z
      .string()
      .meta({ description: 'Default currency of ticket prices for events in this venue' })
      .exactOptional(),
    description: z.string().meta({ description: "Description's of the entity" }).exactOptional(),
    distance: z.number().exactOptional(),
    dma: z
      .array(DmaSchema)
      .meta({ description: 'The list of associated DMAs (Designated Market Areas) of the venue' })
      .exactOptional(),
    externalLinks: z
      .record(z.string(), z.array(ExternalLinkSchema))
      .meta({ description: 'List of external links' })
      .exactOptional(),
    generalInfo: VenueGeneralInfoSchema.exactOptional(),
    id: z.string().meta({ description: 'Unique id of the entity in the discovery API' }),
    images: z
      .array(ImageSchema)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Images of the entity' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'Locale in which the content is returned' })
      .exactOptional(),
    location: LocationSchema.exactOptional(),
    markets: z.array(MarketSchema).meta({ description: 'Markets of the venue' }).exactOptional(),
    name: z.string().meta({ description: 'Name of the entity' }).exactOptional(),
    parkingDetail: z.string().meta({ description: 'Venue parking info' }).exactOptional(),
    postalCode: z
      .string()
      .meta({ description: 'Postal code / zipcode of the venue' })
      .exactOptional(),
    social: SocialSchema.exactOptional(),
    state: StateSchema.exactOptional(),
    test: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Indicate if this is a test entity, by default test entities won't appear in discovery API",
      })
      .exactOptional(),
    timezone: z.string().meta({ description: 'Timezone of the venue' }).exactOptional(),
    type: z.enum(['event', 'venue', 'attraction']).meta({ description: 'Type of the entity' }),
    units: z.string().exactOptional(),
    upcomingEvents: z
      .record(z.string(), z.int32())
      .meta({ description: 'number of upcoming events' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL of a web site detail page of the entity' })
      .exactOptional(),
  })
  .meta({ description: 'Venue' })

export type VenueSchema = z.infer<typeof VenueSchema>

export const VenueExtensionsSchema = z
  .object({ geolocation: GeolocationVenueExtensionsSchema.exactOptional() })
  .meta({ description: "All Venue's extensions" })

export type VenueExtensionsSchema = z.infer<typeof VenueExtensionsSchema>
