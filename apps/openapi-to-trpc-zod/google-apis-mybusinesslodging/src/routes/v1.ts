import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(LodgingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        updateMask: z.string().exactOptional(),
        accessibility: AccessibilitySchema.meta({
          description:
            'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
        }).exactOptional(),
        activities: ActivitiesSchema.meta({
          description: 'Amenities and features related to leisure and play.',
        }).exactOptional(),
        allUnits: GuestUnitFeaturesSchema.meta({
          description: 'Output only. All units on the property have at least these attributes.',
          readOnly: true,
        }).exactOptional(),
        business: BusinessSchema.meta({
          description: 'Features of the property of specific interest to the business traveler.',
        }).exactOptional(),
        commonLivingArea: LivingAreaSchema.meta({
          description: 'Features of the shared living areas available in this Lodging.',
        }).exactOptional(),
        connectivity: ConnectivitySchema.meta({
          description:
            'The ways in which the property provides guests with the ability to access the internet.',
        }).exactOptional(),
        families: FamiliesSchema.meta({
          description: 'Services and amenities for families and young guests.',
        }).exactOptional(),
        foodAndDrink: FoodAndDrinkSchema.meta({
          description: 'Meals, snacks, and beverages available at the property.',
        }).exactOptional(),
        guestUnits: z
          .array(GuestUnitTypeSchema)
          .meta({ description: 'Individual GuestUnitTypes that are available in this Lodging.' })
          .exactOptional(),
        healthAndSafety: HealthAndSafetySchema.meta({
          description: 'Health and safety measures implemented by the hotel during COVID-19.',
        }).exactOptional(),
        housekeeping: HousekeepingSchema.meta({
          description:
            'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
        }).exactOptional(),
        metadata: LodgingMetadataSchema.meta({
          description: 'Required. Metadata for the lodging.',
        }).exactOptional(),
        parking: ParkingSchema.meta({
          description: 'Parking options at the property.',
        }).exactOptional(),
        pets: PetsSchema.meta({
          description: 'Policies regarding guest-owned animals.',
        }).exactOptional(),
        policies: PoliciesSchema.meta({
          description: 'Property rules that impact guests.',
        }).exactOptional(),
        pools: PoolsSchema.meta({
          description: 'Swimming pool or recreational water facilities available at the hotel.',
        }).exactOptional(),
        property: PropertySchema.meta({
          description:
            "General factual information about the property's physical structure and important dates.",
        }).exactOptional(),
        services: ServicesSchema.meta({
          description:
            'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
        }).exactOptional(),
        someUnits: GuestUnitFeaturesSchema.meta({
          description: 'Output only. Some units on the property have as much as these attributes.',
          readOnly: true,
        }).exactOptional(),
        sustainability: SustainabilitySchema.meta({
          description: 'Sustainability practices implemented at the hotel.',
        }).exactOptional(),
        transportation: TransportationSchema.meta({
          description: 'Vehicles or vehicular services facilitated or owned by the property.',
        }).exactOptional(),
        wellness: WellnessSchema.meta({
          description:
            'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
        }).exactOptional(),
      }),
    )
    .output(LodgingSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetGoogleUpdated: t.procedure
    .input(
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
        name: z.string(),
        readMask: z.string().exactOptional(),
      }),
    )
    .output(GetGoogleUpdatedLodgingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
