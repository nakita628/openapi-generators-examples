import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AccessibilitySchema,
  ActivitiesSchema,
  BusinessSchema,
  ConnectivitySchema,
  FamiliesSchema,
  FoodAndDrinkSchema,
  GetGoogleUpdatedLodgingResponseSchema,
  GuestUnitFeaturesSchema,
  GuestUnitTypeSchema,
  HealthAndSafetySchema,
  HousekeepingSchema,
  LivingAreaSchema,
  LodgingMetadataSchema,
  LodgingSchema,
  ParkingSchema,
  PetsSchema,
  PoliciesSchema,
  PoolsSchema,
  PropertySchema,
  ServicesSchema,
  SustainabilitySchema,
  TransportationSchema,
  WellnessSchema,
} from '../components'

export const getV1Name = os
  .route({
    method: 'GET',
    path: '/v1/{name}',
    tags: ['locations'],
    description: 'Returns the Lodging of a specific location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(LodgingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchV1Name = os
  .route({
    method: 'PATCH',
    path: '/v1/{name}',
    tags: ['locations'],
    description: 'Updates the Lodging of a specific location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'updateMask?': type('string'),
      'accessibility?': AccessibilitySchema,
      'activities?': ActivitiesSchema,
      'allUnits?': GuestUnitFeaturesSchema,
      'business?': BusinessSchema,
      'commonLivingArea?': LivingAreaSchema,
      'connectivity?': ConnectivitySchema,
      'families?': FamiliesSchema,
      'foodAndDrink?': FoodAndDrinkSchema,
      'guestUnits?': type(GuestUnitTypeSchema)
        .array()
        .describe('Individual GuestUnitTypes that are available in this Lodging.'),
      'healthAndSafety?': HealthAndSafetySchema,
      'housekeeping?': HousekeepingSchema,
      'metadata?': LodgingMetadataSchema,
      'parking?': ParkingSchema,
      'pets?': PetsSchema,
      'policies?': PoliciesSchema,
      'pools?': PoolsSchema,
      'property?': PropertySchema,
      'services?': ServicesSchema,
      'someUnits?': GuestUnitFeaturesSchema,
      'sustainability?': SustainabilitySchema,
      'transportation?': TransportationSchema,
      'wellness?': WellnessSchema,
    }),
  )
  .output(LodgingSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1NameGetGoogleUpdated = os
  .route({
    method: 'GET',
    path: '/v1/{name}:getGoogleUpdated',
    tags: ['locations'],
    description: 'Returns the Google updated Lodging of a specific location.',
    successDescription: 'Successful response',
  })
  .input(
    type({
      name: type('string'),
      '$.xgafv?': type("'1' | '2'"),
      'access_token?': type('string'),
      'alt?': type("'json' | 'media' | 'proto'"),
      'callback?': type('string'),
      'fields?': type('string'),
      'key?': type('string'),
      'oauth_token?': type('string'),
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': type('string'),
      'upload_protocol?': type('string'),
      'uploadType?': type('string'),
      'readMask?': type('string'),
    }),
  )
  .output(GetGoogleUpdatedLodgingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
