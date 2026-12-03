import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AddressIdSchema,
  AddressSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  IndividualAddressSchema,
  IndividualNameSchema,
  IndividualSchema,
  LicenseSchema,
  PartyIdSchema,
  PartyRoleSchema,
  ResourceIdSchema,
  RoleIdSchema,
} from '../components'

const t = initTRPC.create()

export const individualsRouter = t.router({
  getIndividuals: t.procedure
    .input(
      z.object({
        dateOfBirth: z.string().exactOptional(),
        placeOfBirth: z.string().exactOptional(),
      }),
    )
    .output(z.array(IndividualSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividuals: t.procedure
    .input(IndividualSchema)
    .output(IndividualSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyId: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(IndividualSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyId: t.procedure
    .input(
      z.object({
        partyId: z.string(),
        addresses: z.array(IndividualAddressSchema).exactOptional(),
        dateOfBirth: z.iso
          .date()
          .meta({
            description:
              "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
            examples: ['1979-01-13'],
          }),
        electronicAddresses: z.array(ElectronicAddressSchema).exactOptional(),
        fromDate: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            examples: ['1979-01-13T09:05:06+10:00'],
            readOnly: true,
          })
          .exactOptional(),
        gender: z
          .enum(['Female', 'Male', 'Not Applicable', 'Not Known'])
          .default('Male')
          .meta({ description: "The individual's gender." })
          .exactOptional(),
        id: PartyIdSchema.meta({
          description: "The party's unique identifier.",
          readOnly: true,
        }).exactOptional(),
        names: z.array(IndividualNameSchema).exactOptional(),
        placeOfBirth: z
          .string()
          .meta({
            description: "The individual's place of birth, for example, `Tamworth`.",
            examples: ['Tamworth'],
          }),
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
    .output(IndividualSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIndividualsPartyId: t.procedure.input(z.object({ partyId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getIndividualsPartyIdAddresses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(AddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdAddresses: t.procedure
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
  getIndividualsPartyIdAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdAddressesAddressId: t.procedure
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
  deleteIndividualsPartyIdAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdBusinessNames: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(BusinessNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdBusinessNames: t.procedure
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
  getIndividualsPartyIdBusinessNamesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(BusinessNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdBusinessNamesProductId: t.procedure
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
  deleteIndividualsPartyIdBusinessNamesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdElectronicAddresses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(ElectronicAddressSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdElectronicAddresses: t.procedure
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
  getIndividualsPartyIdElectronicAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(ElectronicAddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdElectronicAddressesAddressId: t.procedure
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
  deleteIndividualsPartyIdElectronicAddressesAddressId: t.procedure
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdLicenses: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(LicenseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdLicenses: t.procedure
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
  getIndividualsPartyIdLicensesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(LicenseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdLicensesProductId: t.procedure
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
  deleteIndividualsPartyIdLicensesProductId: t.procedure
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIndividualsPartyIdRoles: t.procedure
    .input(z.object({ partyId: z.string() }))
    .output(z.array(PartyRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIndividualsPartyIdRoles: t.procedure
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
  getIndividualsPartyIdRolesRoleId: t.procedure
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .output(PartyRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIndividualsPartyIdRolesRoleId: t.procedure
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
  deleteIndividualsPartyIdRolesRoleId: t.procedure
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
