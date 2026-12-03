import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProspectSchema, SchemaSchema } from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiStorageProfileSystemProfiles: t.procedure
    .input(
      z.object({
        ttl: z
          .int()
          .meta({ examples: [365] })
          .exactOptional(),
        birthDate: z
          .string()
          .meta({
            description: "Client's birth date in ISO 8601 format.",
            examples: ['1925-11-17'],
          })
          .exactOptional(),
        document: z.string().meta({ description: "Client's document.", examples: ['12345678900'] }),
        documentType: z
          .string()
          .meta({ description: 'Type of document informed in `document`.', examples: ['CPF'] }),
        email: z
          .string()
          .meta({ description: "Client's email address.", examples: ['john.doe@example.com'] }),
        firstName: z.string().meta({ description: "Client's first name.", examples: ['John'] }),
        lastName: z.string().meta({ description: "Client's last name.", examples: ['Doe'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiStorageProfileSystemProfilesSchema: t.procedure
    .input(SchemaSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        ttl: z
          .int()
          .meta({ examples: [365] })
          .exactOptional(),
        birthDate: z.unknown().exactOptional(),
        document: z.unknown().exactOptional(),
        documentType: z.unknown().exactOptional(),
        email: z.unknown().exactOptional(),
        firstName: z.unknown().exactOptional(),
        lastName: z.unknown().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdAddresses: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        administrativeAreaLevel1: z
          .string()
          .meta({
            description: 'Name of administrative area, such as the state or province.',
            examples: ['RJ'],
          }),
        countryCode: z
          .string()
          .meta({ description: 'Two letter country code.', examples: ['BR'] })
          .exactOptional(),
        countryName: z
          .string()
          .meta({ description: 'Name of the address country.', examples: ['Brasil'] }),
        locality: z
          .string()
          .meta({
            description: 'Name of address locality, such as the city.',
            examples: ['Locality'],
          }),
        localityAreaLevel1: z
          .string()
          .meta({
            description: 'Name of the address locality area, such as the neighborhood or district.',
            examples: ['Locality area'],
          }),
        postalCode: z
          .string()
          .meta({ description: 'Address postal code.', examples: ['20200-000'] }),
        route: z.string().meta({ description: 'Address route or street name.', examples: ['51'] }),
        streetNumber: z.string().meta({ description: 'Address street number.', examples: ['999'] }),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesUnmask: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdAddressesAddressId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        administrativeAreaLevel1: z.unknown().exactOptional(),
        countryCode: z.unknown().exactOptional(),
        countryName: z.unknown().exactOptional(),
        locality: z.unknown().exactOptional(),
        localityAreaLevel1: z.unknown().exactOptional(),
        postalCode: z.unknown().exactOptional(),
        route: z.unknown().exactOptional(),
        streetNumber: z.unknown().exactOptional(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdUnmask: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
        addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.object({}))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdAddressesAddressIdVersionsAddressVersionIdUnmask:
    t.procedure
      .input(
        z.object({
          profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
          addressId: z.string().meta({ examples: ['bf82180e-cf9e-4089-9af6-ae1518555992'] }),
          addressVersionId: z.string().meta({ examples: ['86dfae79-1d23-43f2-a643-2fc8f1839461'] }),
          reason: z.string().meta({ examples: ['data-validation'] }),
          alternativeKey: z
            .string()
            .meta({ examples: ['email'] })
            .exactOptional(),
        }),
      )
      .output(z.object({}))
      .query(() => {
        throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
      }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        body: z.any(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProfilesProfileIdPurchaseInfo: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
        body: z.any(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdPurchaseInfoUnmask: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdUnmask: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        reason: z.string().meta({ examples: ['data-validation'] }),
        alternativeKey: z
          .string()
          .meta({ examples: ['email'] })
          .exactOptional(),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionId: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProfilesProfileIdVersionsProfileVersionIdUnmask: t.procedure
    .input(
      z.object({
        profileId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        profileVersionId: z.string().meta({ examples: ['70caf394-8534-447e-a0ca-1803c669c771'] }),
        reason: z.string().meta({ examples: ['data-validation'] }),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiStorageProfileSystemProspects: t.procedure
    .input(ProspectSchema)
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiStorageProfileSystemProspectsProspectId: t.procedure
    .input(
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        body: z.any(),
      }),
    )
    .output(z.object({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiStorageProfileSystemProspectsProspectIdUnmask: t.procedure
    .input(
      z.object({
        prospectId: z.string().meta({ examples: ['51clk394-8534-447e-a0ca-1803p669c987'] }),
        reason: z.string().meta({ examples: ['data-validation'] }),
      }),
    )
    .output(z.array(z.any()))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
