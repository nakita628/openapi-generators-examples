import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ProspectSchema, SchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiStorageProfileSystemProfiles: t.procedure
    .input(
      v.object({
        ttl: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [365] }))),
        birthDate: v.optional(
          v.pipe(
            v.string(),
            v.description("Client's birth date in ISO 8601 format."),
            v.metadata({ examples: ['1925-11-17'] }),
          ),
        ),
        document: v.pipe(
          v.string(),
          v.description("Client's document."),
          v.metadata({ examples: ['12345678900'] }),
        ),
        documentType: v.pipe(
          v.string(),
          v.description('Type of document informed in `document`.'),
          v.metadata({ examples: ['CPF'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description("Client's email address."),
          v.metadata({ examples: ['john.doe@example.com'] }),
        ),
        firstName: v.pipe(
          v.string(),
          v.description("Client's first name."),
          v.metadata({ examples: ['John'] }),
        ),
        lastName: v.pipe(
          v.string(),
          v.description("Client's last name."),
          v.metadata({ examples: ['Doe'] }),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiStorageProfileSystemProfilesSchema: t.procedure
    .input(SchemaSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        ttl: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [365] }))),
        birthDate: v.optional(v.unknown()),
        document: v.optional(v.unknown()),
        documentType: v.optional(v.unknown()),
        email: v.optional(v.unknown()),
        firstName: v.optional(v.unknown()),
        lastName: v.optional(v.unknown()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        administrativeAreaLevel1: v.pipe(
          v.string(),
          v.description('Name of administrative area, such as the state or province.'),
          v.metadata({ examples: ['RJ'] }),
        ),
        countryCode: v.optional(
          v.pipe(
            v.string(),
            v.description('Two letter country code.'),
            v.metadata({ examples: ['BR'] }),
          ),
        ),
        countryName: v.pipe(
          v.string(),
          v.description('Name of the address country.'),
          v.metadata({ examples: ['Brasil'] }),
        ),
        locality: v.pipe(
          v.string(),
          v.description('Name of address locality, such as the city.'),
          v.metadata({ examples: ['Locality'] }),
        ),
        localityAreaLevel1: v.pipe(
          v.string(),
          v.description('Name of the address locality area, such as the neighborhood or district.'),
          v.metadata({ examples: ['Locality area'] }),
        ),
        postalCode: v.pipe(
          v.string(),
          v.description('Address postal code.'),
          v.metadata({ examples: ['20200-000'] }),
        ),
        route: v.pipe(
          v.string(),
          v.description('Address route or street name.'),
          v.metadata({ examples: ['51'] }),
        ),
        streetNumber: v.pipe(
          v.string(),
          v.description('Address street number.'),
          v.metadata({ examples: ['999'] }),
        ),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesUnmask: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        administrativeAreaLevel1: v.optional(v.unknown()),
        countryCode: v.optional(v.unknown()),
        countryName: v.optional(v.unknown()),
        locality: v.optional(v.unknown()),
        localityAreaLevel1: v.optional(v.unknown()),
        postalCode: v.optional(v.unknown()),
        route: v.optional(v.unknown()),
        streetNumber: v.optional(v.unknown()),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        addressId: v.pipe(
          v.string(),
          v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        ),
        addressVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask:
    t.procedure
      .input(
        v.object({
          profileId: v.pipe(
            v.string(),
            v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
          ),
          addressId: v.pipe(
            v.string(),
            v.metadata({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
          ),
          addressVersionId: v.pipe(
            v.string(),
            v.metadata({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
          ),
          reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
          alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        }),
      )
      .output(v.object({}))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        body: v.any(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
        body: v.any(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    )
    .output(v.array(v.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdUnmask: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
        alternativeKey: v.optional(v.pipe(v.string(), v.metadata({ examples: ['email'] }))),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        profileVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask: t.procedure
    .input(
      v.object({
        profileId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        profileVersionId: v.pipe(
          v.string(),
          v.metadata({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProspects: t.procedure
    .input(ProspectSchema)
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
        body: v.any(),
      }),
    )
    .output(v.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectIdUnmask: t.procedure
    .input(
      v.object({
        prospectId: v.pipe(
          v.string(),
          v.metadata({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        ),
        reason: v.pipe(v.string(), v.metadata({ examples: ['data-validation'] })),
      }),
    )
    .output(v.array(v.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
