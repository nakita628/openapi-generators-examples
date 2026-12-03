import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      readMask: z.string().exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      updateMask: z.string().exactOptional(),
      accessibility: AccessibilitySchema.exactOptional(),
      activities: ActivitiesSchema.exactOptional(),
      allUnits: GuestUnitFeaturesSchema.exactOptional(),
      business: BusinessSchema.exactOptional(),
      commonLivingArea: LivingAreaSchema.exactOptional(),
      connectivity: ConnectivitySchema.exactOptional(),
      families: FamiliesSchema.exactOptional(),
      foodAndDrink: FoodAndDrinkSchema.exactOptional(),
      guestUnits: z
        .array(GuestUnitTypeSchema)
        .meta({ description: 'Individual GuestUnitTypes that are available in this Lodging.' })
        .exactOptional(),
      healthAndSafety: HealthAndSafetySchema.exactOptional(),
      housekeeping: HousekeepingSchema.exactOptional(),
      metadata: LodgingMetadataSchema.exactOptional(),
      parking: ParkingSchema.exactOptional(),
      pets: PetsSchema.exactOptional(),
      policies: PoliciesSchema.exactOptional(),
      pools: PoolsSchema.exactOptional(),
      property: PropertySchema.exactOptional(),
      services: ServicesSchema.exactOptional(),
      someUnits: GuestUnitFeaturesSchema.exactOptional(),
      sustainability: SustainabilitySchema.exactOptional(),
      transportation: TransportationSchema.exactOptional(),
      wellness: WellnessSchema.exactOptional(),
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
    z.object({
      name: z.string(),
      '$.xgafv': z.enum(['1', '2']).exactOptional(),
      access_token: z.string().exactOptional(),
      alt: z.enum(['json', 'media', 'proto']).exactOptional(),
      callback: z.string().exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      upload_protocol: z.string().exactOptional(),
      uploadType: z.string().exactOptional(),
      readMask: z.string().exactOptional(),
    }),
  )
  .output(GetGoogleUpdatedLodgingResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
