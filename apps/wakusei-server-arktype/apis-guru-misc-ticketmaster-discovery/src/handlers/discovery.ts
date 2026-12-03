import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'sort?': type('string').and(/^(name|relevance),(asc|desc)$/),
      'classificationName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'classificationId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'keyword?': type('string'),
      'id?': type('string'),
      'source?': type("'ticketmaster' | ' universe' | ' frontgate' | ' tmr'"),
      'includeTest?': type("'yes' | ' no' | ' only'"),
      'page?': type('string'),
      'size?': type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
      'includeSpellcheck?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      'sort?': type('string').and(/^name,asc|name,desc$/),
      'keyword?': type('string'),
      'id?': type('string'),
      'source?': type("'ticketmaster' | ' universe' | ' frontgate' | ' tmr'"),
      'includeTest?': type("'yes' | ' no' | ' only'"),
      'page?': type('string'),
      'size?': type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
      'includeSpellcheck?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      'sort?': type('string').and(
        /^((name|date|relevance|name,date|date,name),(asc|desc))|(distance,asc)|(onSaleStartDate,asc)|(id,asc)$/,
      ),
      'startDateTime?': type('string'),
      'endDateTime?': type('string'),
      'onsaleStartDateTime?': type('string'),
      'onsaleOnStartDate?': type('string'),
      'onsaleOnAfterStartDate?': type('string'),
      'onsaleEndDateTime?': type('string'),
      'city?': type('string'),
      'countryCode?': type('string'),
      'stateCode?': type('string'),
      'postalCode?': type('string'),
      'venueId?': type('string'),
      'attractionId?': type('string'),
      'segmentId?': type('string'),
      'segmentName?': type('string'),
      'classificationName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'classificationId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('unknown[]'),
      'marketId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'promoterId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'dmaId?': type('string').and(/^\s*$|^(\d+(,\d+)*)?$/),
      'includeTBA?': type("'yes' | ' no' | ' only'"),
      'includeTBD?': type("'yes' | ' no' | ' only'"),
      'clientVisibility?': type('string'),
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': type("'miles' | 'km'"),
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'keyword?': type('string'),
      'id?': type('string'),
      'source?': type("'ticketmaster' | ' universe' | ' frontgate' | ' tmr'"),
      'includeTest?': type("'yes' | ' no' | ' only'"),
      'page?': type('string'),
      'size?': type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
      'includeSpellcheck?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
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
    type({
      'keyword?': type('string'),
      'source?': type("'ticketmaster' | ' universe' | ' frontgate' | ' tmr'"),
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': type("'miles' | 'km'"),
      'size?': type('string'),
      'includeFuzzy?': type("'yes' | ' no'"),
      'clientVisibility?': type('string'),
      'countryCode?': type('string'),
      'includeTBA?': type("'yes' | ' no' | ' only'"),
      'includeTBD?': type("'yes' | ' no' | ' only'"),
      'segmentId?': type('string'),
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
      'includeSpellcheck?': type("'yes' | ' no'"),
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
    type({
      'sort?': type('string').and(/^(name|relevance|distance),(asc|desc)$/),
      'stateCode?': type('string'),
      'countryCode?': type('string'),
      'latlong?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$/,
      ),
      'radius?': type('string').and(/^\s*$|^0*1?\d{1,4}$/),
      'unit?': type("'miles' | 'km'"),
      'geoPoint?': type('string').and(
        /^\s*$|^-?(90(\.0+)?|[0-8]?[0-9](\.\d+)?),-?(180(\.0+)?|(1[0-7][0-9]|\d{1,2})(\.\d+)?)$|^[a-zA-Z0-9]{1,9}$/,
      ),
      'keyword?': type('string'),
      'id?': type('string'),
      'source?': type("'ticketmaster' | ' universe' | ' frontgate' | ' tmr'"),
      'includeTest?': type("'yes' | ' no' | ' only'"),
      'page?': type('string'),
      'size?': type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
      'includeSpellcheck?': type("'yes' | ' no'"),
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
    type({
      id: type('string'),
      'locale?': type('string'),
      'includeLicensedContent?': type("'yes' | ' no'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
