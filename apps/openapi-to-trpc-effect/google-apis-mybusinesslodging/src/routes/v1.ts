import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          readMask: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LodgingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1Name: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          updateMask: Schema.optionalKey(Schema.String),
          accessibility: Schema.optionalKey(
            AccessibilitySchema.annotate({
              description:
                'Physical adaptations made to the property in consideration of varying levels of human physical ability.',
            }),
          ),
          activities: Schema.optionalKey(
            ActivitiesSchema.annotate({
              description: 'Amenities and features related to leisure and play.',
            }),
          ),
          allUnits: Schema.optionalKey(
            GuestUnitFeaturesSchema.annotate({
              description: 'Output only. All units on the property have at least these attributes.',
              readOnly: true,
            }),
          ),
          business: Schema.optionalKey(
            BusinessSchema.annotate({
              description:
                'Features of the property of specific interest to the business traveler.',
            }),
          ),
          commonLivingArea: Schema.optionalKey(
            LivingAreaSchema.annotate({
              description: 'Features of the shared living areas available in this Lodging.',
            }),
          ),
          connectivity: Schema.optionalKey(
            ConnectivitySchema.annotate({
              description:
                'The ways in which the property provides guests with the ability to access the internet.',
            }),
          ),
          families: Schema.optionalKey(
            FamiliesSchema.annotate({
              description: 'Services and amenities for families and young guests.',
            }),
          ),
          foodAndDrink: Schema.optionalKey(
            FoodAndDrinkSchema.annotate({
              description: 'Meals, snacks, and beverages available at the property.',
            }),
          ),
          guestUnits: Schema.optionalKey(
            Schema.Array(GuestUnitTypeSchema).annotate({
              description: 'Individual GuestUnitTypes that are available in this Lodging.',
            }),
          ),
          healthAndSafety: Schema.optionalKey(
            HealthAndSafetySchema.annotate({
              description: 'Health and safety measures implemented by the hotel during COVID-19.',
            }),
          ),
          housekeeping: Schema.optionalKey(
            HousekeepingSchema.annotate({
              description:
                'Conveniences provided in guest units to facilitate an easier, more comfortable stay.',
            }),
          ),
          metadata: Schema.optionalKey(
            LodgingMetadataSchema.annotate({ description: 'Required. Metadata for the lodging.' }),
          ),
          parking: Schema.optionalKey(
            ParkingSchema.annotate({ description: 'Parking options at the property.' }),
          ),
          pets: Schema.optionalKey(
            PetsSchema.annotate({ description: 'Policies regarding guest-owned animals.' }),
          ),
          policies: Schema.optionalKey(
            PoliciesSchema.annotate({ description: 'Property rules that impact guests.' }),
          ),
          pools: Schema.optionalKey(
            PoolsSchema.annotate({
              description: 'Swimming pool or recreational water facilities available at the hotel.',
            }),
          ),
          property: Schema.optionalKey(
            PropertySchema.annotate({
              description:
                "General factual information about the property's physical structure and important dates.",
            }),
          ),
          services: Schema.optionalKey(
            ServicesSchema.annotate({
              description:
                'Conveniences or help provided by the property to facilitate an easier, more comfortable stay.',
            }),
          ),
          someUnits: Schema.optionalKey(
            GuestUnitFeaturesSchema.annotate({
              description:
                'Output only. Some units on the property have as much as these attributes.',
              readOnly: true,
            }),
          ),
          sustainability: Schema.optionalKey(
            SustainabilitySchema.annotate({
              description: 'Sustainability practices implemented at the hotel.',
            }),
          ),
          transportation: Schema.optionalKey(
            TransportationSchema.annotate({
              description: 'Vehicles or vehicular services facilitated or owned by the property.',
            }),
          ),
          wellness: Schema.optionalKey(
            WellnessSchema.annotate({
              description:
                'Guest facilities at the property to promote or maintain health, beauty, and fitness.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LodgingSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1NameGetGoogleUpdated: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
          access_token: Schema.optionalKey(Schema.String),
          alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
          callback: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.optionalKey(Schema.Boolean),
          quotaUser: Schema.optionalKey(Schema.String),
          upload_protocol: Schema.optionalKey(Schema.String),
          uploadType: Schema.optionalKey(Schema.String),
          name: Schema.String,
          readMask: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetGoogleUpdatedLodgingResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
