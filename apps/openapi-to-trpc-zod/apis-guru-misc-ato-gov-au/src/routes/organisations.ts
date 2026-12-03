import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  LicenseSchema,
  OrganisationAddressSchema,
  OrganisationNameSchema,
  OrganisationSchema,
  PartyIdSchema,
  PartyRoleSchema,
  RegisteredIdentifierSchema,
  ResourceIdSchema,
  RoleIdSchema,
} from '../components'

const t = initTRPC.create()

export const organisationsRouter = t.router({
  getOrganisations: t.procedure
    .input(
      z.object({
        registeredIdentifier: z.string().exactOptional(),
        identifier: z.string().exactOptional(),
      }),
    )
    .output(z.array(OrganisationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisations: t.procedure
    .input(OrganisationSchema)
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyId: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(OrganisationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        addresses: z.array(OrganisationAddressSchema).exactOptional(),
        electronicAddresses: z.array(ElectronicAddressSchema).exactOptional(),
        establishmentDate: z.iso
          .date()
          .meta({
            description:
              "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
            examples: ['1928-03-03'],
          }),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: PartyIdSchema.meta({
          description: "The party's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        legalEntityType: z
          .enum(['Company', 'Partnership', 'Trust', 'Joint Venture'])
          .default('Company')
          .meta({ description: "The organisation's legal entity type." }),
        names: z.array(OrganisationNameSchema).exactOptional(),
        registeredIdentifiers: z.array(RegisteredIdentifierSchema).exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(OrganisationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyId: t.procedure.input(z.object({ partyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getOrganisationsPartyIdAddresses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdAddresses: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        city: z
          .string()
          .meta({ description: 'The city.', examples: ['Canberra'] })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country.', examples: ['Australia'] })
          .exactOptional(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: AddressIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        line1: z
          .string()
          .meta({ description: 'The address line 1.', examples: ['Level 7'] })
          .exactOptional(),
        line2: z
          .string()
          .meta({ description: 'The address line 2.', examples: ['21 Genge Street'] })
          .exactOptional(),
        line3: z
          .string()
          .meta({ description: 'The address line 3.', examples: [''] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The address name.', examples: ['Kembery Building'] })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'The postal code.', examples: ['2601'] })
          .exactOptional(),
        suburb: z
          .string()
          .meta({ description: 'The suburb.', examples: ['Civic'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        addressId: z.string(),
        city: z
          .string()
          .meta({ description: 'The city.', examples: ['Canberra'] })
          .exactOptional(),
        country: z
          .string()
          .meta({ description: 'The country.', examples: ['Australia'] })
          .exactOptional(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: AddressIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        line1: z
          .string()
          .meta({ description: 'The address line 1.', examples: ['Level 7'] })
          .exactOptional(),
        line2: z
          .string()
          .meta({ description: 'The address line 2.', examples: ['21 Genge Street'] })
          .exactOptional(),
        line3: z
          .string()
          .meta({ description: 'The address line 3.', examples: [''] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The address name.', examples: ['Kembery Building'] })
          .exactOptional(),
        postalCode: z
          .string()
          .meta({ description: 'The postal code.', examples: ['2601'] })
          .exactOptional(),
        suburb: z
          .string()
          .meta({ description: 'The suburb.', examples: ['Civic'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(AddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNames: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(BusinessNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdBusinessNames: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: ResourceIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        lifecycleState: z
          .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
          .default('Pending Approval')
          .meta({ description: "The business name's lifecycle state." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The business name.', examples: ['XYZ Technology Ventures'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(BusinessNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        productId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: ResourceIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        lifecycleState: z
          .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
          .default('Pending Approval')
          .meta({ description: "The business name's lifecycle state." })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'The business name.', examples: ['XYZ Technology Ventures'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(BusinessNameSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdBusinessNamesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(ElectronicAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdElectronicAddresses: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        areaCode: z
          .string()
          .meta({ description: 'The area code, for example, "02".', examples: ['02'] })
          .exactOptional(),
        countryPrefix: z
          .string()
          .meta({ description: 'The country prefix, for example, "61".', examples: ['61'] })
          .exactOptional(),
        electronicAddressType: z
          .enum(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
          .default('Landline')
          .meta({ description: 'The electronic address type.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
            examples: [''],
          })
          .exactOptional(),
        extension: z
          .string()
          .meta({ description: 'The extension number, for example, "4453".', examples: [''] })
          .exactOptional(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: AddressIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        number: z
          .string()
          .meta({ description: 'The number, for example, "62164453".', examples: ['62164453'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The website address, for example, "https://ato.gov.au".',
            examples: [''],
          })
          .exactOptional(),
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(ElectronicAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        addressId: z.string(),
        areaCode: z
          .string()
          .meta({ description: 'The area code, for example, "02".', examples: ['02'] })
          .exactOptional(),
        countryPrefix: z
          .string()
          .meta({ description: 'The country prefix, for example, "61".', examples: ['61'] })
          .exactOptional(),
        electronicAddressType: z
          .enum(['Email', 'Fax', 'Landline', 'Mobile', 'Website'])
          .default('Landline')
          .meta({ description: 'The electronic address type.' })
          .exactOptional(),
        email: z
          .string()
          .meta({
            description: 'The email address, for example, "robert.ferguson@ato.gov.au".',
            examples: [''],
          })
          .exactOptional(),
        extension: z
          .string()
          .meta({ description: 'The extension number, for example, "4453".', examples: [''] })
          .exactOptional(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: AddressIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        number: z
          .string()
          .meta({ description: 'The number, for example, "62164453".', examples: ['62164453'] })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description: 'The website address, for example, "https://ato.gov.au".',
            examples: [''],
          })
          .exactOptional(),
      }),
    )
    .output(ElectronicAddressSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdElectronicAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicenses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(LicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdLicenses: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: ResourceIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        licenseType: z
          .enum(['Australian Financial Services License', 'License 2B'])
          .default('Australian Financial Services License')
          .meta({ description: 'The license type.' })
          .exactOptional(),
        lifecycleState: z
          .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
          .default('Pending Approval')
          .meta({ description: "The business name's lifecycle state." })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdLicensesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdLicensesProductId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        productId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: ResourceIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        licenseType: z
          .enum(['Australian Financial Services License', 'License 2B'])
          .default('Australian Financial Services License')
          .meta({ description: 'The license type.' })
          .exactOptional(),
        lifecycleState: z
          .enum(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended'])
          .default('Pending Approval')
          .meta({ description: "The business name's lifecycle state." })
          .exactOptional(),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(LicenseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdLicensesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRoles: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(PartyRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postOrganisationsPartyIdRoles: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['2016-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: RoleIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        partyRoleType: z
          .enum(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
          .default('Employee')
          .meta({ description: "The party's role type." })
          .exactOptional(),
        relatedPartyId: PartyIdSchema.meta({
          description: "The related party's unique identifier.",
        }),
        relatedPartyRoleType: z
          .enum(['Association', 'Company', 'Employer', 'Organisation', 'Partnership', 'Trust'])
          .default('Employer')
          .meta({ description: "The related party's role type." })
          .exactOptional(),
        relationshipType: z
          .enum(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship'])
          .default('Employment')
          .meta({ description: 'The relationship type.' }),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getOrganisationsPartyIdRolesRoleId: t.procedure
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putOrganisationsPartyIdRolesRoleId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        roleId: z.string(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['2016-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        id: RoleIdSchema.meta({
          description: "The resource's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        partyRoleType: z
          .enum(['Director', 'Employee', 'Member', 'Partner', 'Trustee'])
          .default('Employee')
          .meta({ description: "The party's role type." })
          .exactOptional(),
        relatedPartyId: PartyIdSchema.meta({
          description: "The related party's unique identifier.",
        }),
        relatedPartyRoleType: z
          .enum(['Association', 'Company', 'Employer', 'Organisation', 'Partnership', 'Trust'])
          .default('Employer')
          .meta({ description: "The related party's role type." })
          .exactOptional(),
        relationshipType: z
          .enum(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship'])
          .default('Employment')
          .meta({ description: 'The relationship type.' }),
        toDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: [''],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(PartyRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteOrganisationsPartyIdRolesRoleId: t.procedure
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
