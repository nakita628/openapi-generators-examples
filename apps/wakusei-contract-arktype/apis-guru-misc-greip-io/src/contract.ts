import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getBulkLookup: oc
    .route({
      method: 'GET',
      path: '/BulkLookup',
      description: 'BulkLookup endpoint: Returns the geolocation data of multiple IP Addresses.',
    })
    .input(
      type({
        key: type('string'),
        ips: type('string'),
        'params?': type('string'),
        'lang?': type('string'),
        'format?': type('string'),
      }),
    ),
  getCountry: oc
    .route({
      method: 'GET',
      path: '/Country',
      description:
        'Country endpoint: Returns the information of a specific country by passing the `countrCode`.',
    })
    .input(
      type({
        key: type('string'),
        CountryCode: type('string'),
        'params?': type('string'),
        'lang?': type('string'),
        'format?': type('string'),
      }),
    ),
  getGeoIP: oc
    .route({
      method: 'GET',
      path: '/GeoIP',
      description: 'GeoIP endpoint: Returns the geolocation data of the visitor.',
    })
    .input(
      type({
        key: type('string'),
        'params?': type('string'),
        'lang?': type('string'),
        'format?': type('string'),
      }),
    ),
  getIPLookup: oc
    .route({
      method: 'GET',
      path: '/IPLookup',
      description: 'IPLookup endpoint: Returns the geolocation data of a specific IP Address.',
    })
    .input(
      type({
        key: type('string'),
        ip: type('string'),
        'params?': type('string'),
        'lang?': type('string'),
        'format?': type('string'),
      }),
    ),
  getBadWords: oc
    .route({
      method: 'GET',
      path: '/badWords',
      description: 'badWords endpoint: Detects whether user inputs contain profanity or not.',
    })
    .input(
      type({
        key: type('string'),
        text: type('string'),
        'listBadWords?': type('string'),
        'scoreOnly?': type('string'),
        'format?': type('string'),
      }),
    ),
}
