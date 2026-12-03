import { os } from '@orpc/server'
import * as v from 'valibot'

export const getDiscoveryV2Attractions = os
  .route({
    method: 'GET',
    path: '/discovery/v2/attractions',
    summary: 'Attraction Search',
    description:
      'Find attractions (artists, sports, packages, plays and so on) and filter your search by name, and much more.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      sort: v.optional(
        v.optional(v.pipe(v.string(), v.regex(/^(name|relevance),(asc|desc)$/)), 'relevance,desc'),
      ),
      classificationName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      classificationId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      keyword: v.optional(v.optional(v.string(), '')),
      id: v.optional(v.optional(v.string(), '')),
      source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
      includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
      page: v.optional(v.optional(v.string(), '0')),
      size: v.optional(v.optional(v.string(), '20')),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2AttractionsId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/attractions/{id}',
    summary: 'Get Attraction Details',
    description:
      'Get details for a specific attraction using the unique identifier for the attraction.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2Classifications = os
  .route({
    method: 'GET',
    path: '/discovery/v2/classifications',
    summary: 'Classification Search',
    description:
      'Find classifications and filter your search by name, and much more. Classifications help define the nature of attractions and events.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      sort: v.optional(v.optional(v.pipe(v.string(), v.regex(/^name,asc|name,desc$/)), 'name,asc')),
      keyword: v.optional(v.optional(v.string(), '')),
      id: v.optional(v.optional(v.string(), '')),
      source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
      includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
      page: v.optional(v.optional(v.string(), '0')),
      size: v.optional(v.optional(v.string(), '20')),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2ClassificationsGenresId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/classifications/genres/{id}',
    summary: 'Get Genre Details',
    description: 'Get details for a specific genre using its unique identifier.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2ClassificationsSegmentsId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/classifications/segments/{id}',
    summary: 'Get Segment Details',
    description: 'Get details for a specific segment using its unique identifier.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2ClassificationsSubgenresId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/classifications/subgenres/{id}',
    summary: 'Get Sub-Genre Details',
    description: 'Get details for a specific sub-genre using its unique identifier.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2ClassificationsId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/classifications/{id}',
    summary: 'Get Classification Details',
    description:
      'Get details for a specific segment, genre, or sub-genre using its unique identifier.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2Events = os
  .route({
    method: 'GET',
    path: '/discovery/v2/events',
    summary: 'Event Search',
    description:
      'Find events and filter your search by location, date, availability, and much more.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      sort: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
            ),
          ),
          'relevance,desc',
        ),
      ),
      startDateTime: v.optional(v.optional(v.string(), '')),
      endDateTime: v.optional(v.optional(v.string(), '')),
      onsaleStartDateTime: v.optional(v.optional(v.string(), '')),
      onsaleOnStartDate: v.optional(v.optional(v.string(), '')),
      onsaleOnAfterStartDate: v.optional(v.optional(v.string(), '')),
      onsaleEndDateTime: v.optional(v.optional(v.string(), '')),
      city: v.optional(v.optional(v.string(), '')),
      countryCode: v.optional(v.optional(v.string(), '')),
      stateCode: v.optional(v.optional(v.string(), '')),
      postalCode: v.optional(v.optional(v.string(), '')),
      venueId: v.optional(v.optional(v.string(), '')),
      attractionId: v.optional(v.optional(v.string(), '')),
      segmentId: v.optional(v.optional(v.string(), '')),
      segmentName: v.optional(v.optional(v.string(), '')),
      classificationName: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      classificationId: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.any()),
        ),
      ),
      marketId: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), '')),
      promoterId: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), '')),
      dmaId: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^(\d+(,\d+)*)?$/)), '')),
      includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
      includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
      clientVisibility: v.optional(v.optional(v.string(), '')),
      latlong: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
      ),
      radius: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50')),
      unit: v.optional(v.optional(v.picklist(['miles', 'km']), 'miles')),
      geoPoint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
      ),
      keyword: v.optional(v.optional(v.string(), '')),
      id: v.optional(v.optional(v.string(), '')),
      source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
      includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
      page: v.optional(v.optional(v.string(), '0')),
      size: v.optional(v.optional(v.string(), '20')),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2EventsId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/events/{id}',
    summary: 'Get Event Details',
    description:
      'Get details for a specific event using the unique identifier for the event. This includes the venue and location, the attraction(s), and the Ticketmaster Website URL for purchasing tickets for the event.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2EventsIdImages = os
  .route({
    method: 'GET',
    path: '/discovery/v2/events/{id}/images',
    summary: 'Get Event Images',
    description: 'Get images for a specific event using the unique identifier for the event.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2Suggest = os
  .route({
    method: 'GET',
    path: '/discovery/v2/suggest',
    tags: ['v2'],
    summary: 'Find Suggest',
    description: 'Find search suggestions and filter your suggestions by location, source, etc.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      keyword: v.optional(v.optional(v.string(), '')),
      source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
      latlong: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
      ),
      radius: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '100')),
      unit: v.optional(v.optional(v.picklist(['miles', 'km']), 'miles')),
      size: v.optional(v.optional(v.string(), '5')),
      includeFuzzy: v.optional(v.picklist(['yes', ' no'])),
      clientVisibility: v.optional(v.optional(v.string(), '')),
      countryCode: v.optional(v.optional(v.string(), '')),
      includeTBA: v.optional(v.picklist(['yes', ' no', ' only'])),
      includeTBD: v.optional(v.picklist(['yes', ' no', ' only'])),
      segmentId: v.optional(v.optional(v.string(), '')),
      geoPoint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
      ),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2Venues = os
  .route({
    method: 'GET',
    path: '/discovery/v2/venues',
    summary: 'Venue Search',
    description: 'Find venues and filter your search by name, and much more.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      sort: v.optional(
        v.optional(
          v.pipe(v.string(), v.regex(/^(name|relevance|distance),(asc|desc)$/)),
          'relevance,desc',
        ),
      ),
      stateCode: v.optional(v.optional(v.string(), '')),
      countryCode: v.optional(v.optional(v.string(), '')),
      latlong: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
            ),
          ),
          '',
        ),
      ),
      radius: v.optional(v.optional(v.pipe(v.string(), v.regex(/^\s*$|^0*1?\d{1,4}$/)), '50')),
      unit: v.optional(v.optional(v.picklist(['miles', 'km']), 'miles')),
      geoPoint: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
            ),
          ),
          '',
        ),
      ),
      keyword: v.optional(v.optional(v.string(), '')),
      id: v.optional(v.optional(v.string(), '')),
      source: v.optional(v.picklist(['ticketmaster', ' universe', ' frontgate', ' tmr'])),
      includeTest: v.optional(v.picklist(['yes', ' no', ' only'])),
      page: v.optional(v.optional(v.string(), '0')),
      size: v.optional(v.optional(v.string(), '20')),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
      includeSpellcheck: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscoveryV2VenuesId = os
  .route({
    method: 'GET',
    path: '/discovery/v2/venues/{id}',
    summary: 'Get Venue Details',
    description: 'Get details for a specific venue using the unique identifier for the venue.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      locale: v.optional(v.optional(v.string(), 'en')),
      includeLicensedContent: v.optional(v.picklist(['yes', ' no'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
