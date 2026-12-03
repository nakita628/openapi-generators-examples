import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProspectSchema, SchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiStorageProfileSystemProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [365] }),
          ),
          birthDate: Schema.optionalKey(
            Schema.String.annotate({
              description: "Client's birth date in ISO 8601 format.",
              jsonSchemaExamples: ['1925-11-17'],
            }),
          ),
          document: Schema.String.annotate({
            description: "Client's document.",
            jsonSchemaExamples: ['12345678900'],
          }),
          documentType: Schema.String.annotate({
            description: 'Type of document informed in `document`.',
            jsonSchemaExamples: ['CPF'],
          }),
          email: Schema.String.annotate({
            description: "Client's email address.",
            jsonSchemaExamples: ['john.doe@example.com'],
          }),
          firstName: Schema.String.annotate({
            description: "Client's first name.",
            jsonSchemaExamples: ['John'],
          }),
          lastName: Schema.String.annotate({
            description: "Client's last name.",
            jsonSchemaExamples: ['Doe'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiStorageProfileSystemProfilesSchema: t.procedure
    .input(Schema.toStandardSchemaV1(SchemaSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          ttl: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [365] }),
          ),
          birthDate: Schema.optionalKey(Schema.Unknown),
          document: Schema.optionalKey(Schema.Unknown),
          documentType: Schema.optionalKey(Schema.Unknown),
          email: Schema.optionalKey(Schema.Unknown),
          firstName: Schema.optionalKey(Schema.Unknown),
          lastName: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          administrativeAreaLevel1: Schema.String.annotate({
            description: 'Name of administrative area, such as the state or province.',
            jsonSchemaExamples: ['RJ'],
          }),
          countryCode: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Two letter country code.',
              jsonSchemaExamples: ['BR'],
            }),
          ),
          countryName: Schema.String.annotate({
            description: 'Name of the address country.',
            jsonSchemaExamples: ['Brasil'],
          }),
          locality: Schema.String.annotate({
            description: 'Name of address locality, such as the city.',
            jsonSchemaExamples: ['Locality'],
          }),
          localityAreaLevel1: Schema.String.annotate({
            description: 'Name of the address locality area, such as the neighborhood or district.',
            jsonSchemaExamples: ['Locality area'],
          }),
          postalCode: Schema.String.annotate({
            description: 'Address postal code.',
            jsonSchemaExamples: ['20200-000'],
          }),
          route: Schema.String.annotate({
            description: 'Address route or street name.',
            jsonSchemaExamples: ['51'],
          }),
          streetNumber: Schema.String.annotate({
            description: 'Address street number.',
            jsonSchemaExamples: ['999'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          administrativeAreaLevel1: Schema.optionalKey(Schema.Unknown),
          countryCode: Schema.optionalKey(Schema.Unknown),
          countryName: Schema.optionalKey(Schema.Unknown),
          locality: Schema.optionalKey(Schema.Unknown),
          localityAreaLevel1: Schema.optionalKey(Schema.Unknown),
          postalCode: Schema.optionalKey(Schema.Unknown),
          route: Schema.optionalKey(Schema.Unknown),
          streetNumber: Schema.optionalKey(Schema.Unknown),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          addressId: Schema.String.annotate({
            jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
          }),
          addressVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
          }),
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask:
    t.procedure
      .input(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            profileId: Schema.String.annotate({
              jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
            }),
            addressId: Schema.String.annotate({
              jsonSchemaExamples: ['bf82180e-cf9e-4089-9af6-ae1518555992'],
            }),
            addressVersionId: Schema.String.annotate({
              jsonSchemaExamples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'],
            }),
            reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
            alternativeKey: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
            ),
          }),
        ),
      )
      .output(Schema.toStandardSchemaV1(Schema.Struct({})))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
          alternativeKey: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['email'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          profileVersionId: Schema.String.annotate({
            jsonSchemaExamples: ['70caf394-8534-447e-a0ca-1803c669c771'],
          }),
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProspects: t.procedure
    .input(Schema.toStandardSchemaV1(ProspectSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
          body: Schema.Unknown,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({})))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectIdUnmask: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          prospectId: Schema.String.annotate({
            jsonSchemaExamples: ['51clk394-8534-447e-a0ca-1803p669c987'],
          }),
          reason: Schema.String.annotate({ jsonSchemaExamples: ['data-validation'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(Schema.Unknown)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
