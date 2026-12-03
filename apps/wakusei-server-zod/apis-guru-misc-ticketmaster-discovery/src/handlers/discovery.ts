import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      sort: z
        .string()
        .regex(/^(name|relevance),(asc|desc)$/)
        .default('relevance,desc')
        .exactOptional(),
      classificationName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        )
        .exactOptional(),
      classificationId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        )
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
      classificationName: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        )
        .exactOptional(),
      classificationId: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.any()),
        )
        .exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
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
    z.object({
      id: z.string(),
      locale: z.string().default('en').exactOptional(),
      includeLicensedContent: z.enum(['yes', ' no']).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
