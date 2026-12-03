import { initTRPC, TRPCError } from '@trpc/server'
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
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        readMask: v.optional(v.string()),
      }),
    )
    .output(LodgingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        updateMask: v.optional(v.string()),
        accessibility: v.optional(
          v.pipe(
            AccessibilitySchema,
            v.description(
              'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
            ),
          ),
        ),
        activities: v.optional(
          v.pipe(
            ActivitiesSchema,
            v.description('Amenities and features related to leisure and play.'),
          ),
        ),
        allUnits: v.optional(
          v.pipe(
            GuestUnitFeaturesSchema,
            v.description('Output only. All units on the property have at least these attributes.'),
            v.metadata({ readOnly: true }),
          ),
        ),
        business: v.optional(
          v.pipe(
            BusinessSchema,
            v.description(
              'Features of the property of specific interest to the business traveler.',
            ),
          ),
        ),
        commonLivingArea: v.optional(
          v.pipe(
            LivingAreaSchema,
            v.description('Features of the shared living areas available in this Lodging.'),
          ),
        ),
        connectivity: v.optional(
          v.pipe(
            ConnectivitySchema,
            v.description(
              'The ways in which the property provides guests with the ability to access the internet.',
            ),
          ),
        ),
        families: v.optional(
          v.pipe(
            FamiliesSchema,
            v.description('Services and amenities for families and young guests.'),
          ),
        ),
        foodAndDrink: v.optional(
          v.pipe(
            FoodAndDrinkSchema,
            v.description('Meals, snacks, and beverages available at the property.'),
          ),
        ),
        guestUnits: v.optional(
          v.pipe(
            v.array(GuestUnitTypeSchema),
            v.description('Individual GuestUnitTypes that are available in this Lodging.'),
          ),
        ),
        healthAndSafety: v.optional(
          v.pipe(
            HealthAndSafetySchema,
            v.description('Health and safety measures implemented by the hotel during COVID-19.'),
          ),
        ),
        housekeeping: v.optional(
          v.pipe(
            HousekeepingSchema,
            v.description(
              'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
            ),
          ),
        ),
        metadata: v.optional(
          v.pipe(LodgingMetadataSchema, v.description('Required. Metadata for the lodging.')),
        ),
        parking: v.optional(
          v.pipe(ParkingSchema, v.description('Parking options at the property.')),
        ),
        pets: v.optional(
          v.pipe(PetsSchema, v.description('Policies regarding guest-owned animals.')),
        ),
        policies: v.optional(
          v.pipe(PoliciesSchema, v.description('Property rules that impact guests.')),
        ),
        pools: v.optional(
          v.pipe(
            PoolsSchema,
            v.description('Swimming pool or recreational water facilities available at the hotel.'),
          ),
        ),
        property: v.optional(
          v.pipe(
            PropertySchema,
            v.description(
              "General factual information about the property's physical structure and important dates.",
            ),
          ),
        ),
        services: v.optional(
          v.pipe(
            ServicesSchema,
            v.description(
              'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
            ),
          ),
        ),
        someUnits: v.optional(
          v.pipe(
            GuestUnitFeaturesSchema,
            v.description(
              'Output only. Some units on the property have as much as these attributes.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        sustainability: v.optional(
          v.pipe(
            SustainabilitySchema,
            v.description('Sustainability practices implemented at the hotel.'),
          ),
        ),
        transportation: v.optional(
          v.pipe(
            TransportationSchema,
            v.description('Vehicles or vehicular services facilitated or owned by the property.'),
          ),
        ),
        wellness: v.optional(
          v.pipe(
            WellnessSchema,
            v.description(
              'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
            ),
          ),
        ),
      }),
    )
    .output(LodgingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetGoogleUpdated: t.procedure
    .input(
      v.object({
        '$.xgafv': v.optional(v.picklist(['1', '2'])),
        access_token: v.optional(v.string()),
        alt: v.optional(v.picklist(['json', 'media', 'proto'])),
        callback: v.optional(v.string()),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(v.boolean()),
        quotaUser: v.optional(v.string()),
        upload_protocol: v.optional(v.string()),
        uploadType: v.optional(v.string()),
        name: v.string(),
        readMask: v.optional(v.string()),
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
