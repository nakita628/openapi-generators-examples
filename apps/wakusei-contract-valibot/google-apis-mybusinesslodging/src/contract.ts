import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getV1Name: oc
    .route({
      method: 'GET',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Returns the Lodging of a specific location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(LodgingSchema),
  patchV1Name: oc
    .route({
      method: 'PATCH',
      path: '/v1/{name}',
      tags: ['locations'],
      description: 'Updates the Lodging of a specific location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        updateMask: v.optional(v.string()),
        accessibility: v.optional(AccessibilitySchema),
        activities: v.optional(ActivitiesSchema),
        allUnits: v.optional(GuestUnitFeaturesSchema),
        business: v.optional(BusinessSchema),
        commonLivingArea: v.optional(LivingAreaSchema),
        connectivity: v.optional(ConnectivitySchema),
        families: v.optional(FamiliesSchema),
        foodAndDrink: v.optional(FoodAndDrinkSchema),
        guestUnits: v.optional(
          v.pipe(
            v.array(GuestUnitTypeSchema),
            v.description('Individual GuestUnitTypes that are available in this Lodging.'),
          ),
        ),
        healthAndSafety: v.optional(HealthAndSafetySchema),
        housekeeping: v.optional(HousekeepingSchema),
        metadata: v.optional(LodgingMetadataSchema),
        parking: v.optional(ParkingSchema),
        pets: v.optional(PetsSchema),
        policies: v.optional(PoliciesSchema),
        pools: v.optional(PoolsSchema),
        property: v.optional(PropertySchema),
        services: v.optional(ServicesSchema),
        someUnits: v.optional(GuestUnitFeaturesSchema),
        sustainability: v.optional(SustainabilitySchema),
        transportation: v.optional(TransportationSchema),
        wellness: v.optional(WellnessSchema),
      }),
    )
    .output(LodgingSchema),
  getV1NameGetGoogleUpdated: oc
    .route({
      method: 'GET',
      path: '/v1/{name}:getGoogleUpdated',
      tags: ['locations'],
      description: 'Returns the Google updated Lodging of a specific location.',
      successDescription: 'Successful response',
    })
    .input(
      v.object({
        name: v.string(),
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema),
}
