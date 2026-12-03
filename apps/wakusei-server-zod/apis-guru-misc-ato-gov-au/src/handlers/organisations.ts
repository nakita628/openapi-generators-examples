import { os } from '@orpc/server'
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

export const getOrganisations = os
  .route({
    method: 'GET',
    path: '/organisations',
    tags: ['Organisations'],
    summary: 'Retrieve a list of organisations',
    description: 'Retrieve a list of organisations\n',
    successDescription: 'A list of organisations was retrieved successfully',
  })
  .input(
    z.object({
      registeredIdentifier: z.string().exactOptional(),
      identifier: z.string().exactOptional(),
    }),
  )
  .output(z.array(OrganisationSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisations = os
  .route({
    method: 'POST',
    path: '/organisations',
    tags: ['Organisations'],
    summary: 'Create an organisation',
    description: 'Create an organisation\n',
    successStatus: 201,
    successDescription: 'Organisation was created',
  })
  .input(OrganisationSchema)
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}',
    tags: ['Organisations'],
    summary: 'Retrieve an organisation',
    description: 'Retrieve an organisation with the specified identifier\n',
    successDescription: 'Individual was retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(OrganisationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}',
    tags: ['Organisations'],
    summary: 'Update an organisation',
    description: 'Update an organisation\n',
    successDescription: 'Organisation was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}',
    tags: ['Organisations'],
    summary: 'Delete an organisation',
    description: 'Delete an organisation with the specified identifier\n',
    successStatus: 204,
    successDescription: 'Organisation was deleted',
  })
  .input(z.object({ partyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/addresses',
    tags: ['Organisations Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(AddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsPartyIdAddresses = os
  .route({
    method: 'POST',
    path: '/organisations/{partyId}/addresses',
    tags: ['Organisations Addresses'],
    summary: 'Create an address',
    description: 'Create an address\n',
    successStatus: 201,
    successDescription: 'Address was created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/addresses/{addressId}',
    tags: ['Organisations Addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieve an address\n',
    successDescription: 'Address was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyIdAddressesAddressId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}/addresses/{addressId}',
    tags: ['Organisations Addresses'],
    summary: 'Update an address',
    description: 'Update an address\n',
    successDescription: 'Address was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyIdAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}/addresses/{addressId}',
    tags: ['Organisations Addresses'],
    summary: 'Delete an address',
    description: 'Delete an address\n',
    successStatus: 204,
    successDescription: 'Address was deleted',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/business-names',
    tags: ['Organisations Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(BusinessNameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsPartyIdBusinessNames = os
  .route({
    method: 'POST',
    path: '/organisations/{partyId}/business-names',
    tags: ['Organisations Business Names'],
    summary: 'Create a business name',
    description: 'Create a business name\n',
    successStatus: 201,
    successDescription: 'Business Name was created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdBusinessNamesProductId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/business-names/{productId}',
    tags: ['Organisations Business Names'],
    summary: 'Retrieve a business name',
    description: 'Retrieve a business name\n',
    successDescription: 'Business Name was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .output(BusinessNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyIdBusinessNamesProductId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}/business-names/{productId}',
    tags: ['Organisations Business Names'],
    summary: 'Update a business name',
    description: 'Update a business name\n',
    successDescription: 'Address was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyIdBusinessNamesProductId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}/business-names/{productId}',
    tags: ['Organisations Business Names'],
    summary: 'Delete a business name',
    description: 'Delete a business name\n',
    successStatus: 204,
    successDescription: 'Address was deleted',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/electronic-addresses',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(ElectronicAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsPartyIdElectronicAddresses = os
  .route({
    method: 'POST',
    path: '/organisations/{partyId}/electronic-addresses',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Create an electronic address',
    description: 'Create an electronic address\n',
    successStatus: 201,
    successDescription: 'Electronic Address was created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/electronic-addresses/{addressId}',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Retrieve an electronic address',
    description: 'Retrieve an electronic address\n',
    successDescription: 'Electronic address was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .output(ElectronicAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}/electronic-addresses/{addressId}',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Update an electronic address',
    description: 'Update an electronic address\n',
    successDescription: 'Electronic Address was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}/electronic-addresses/{addressId}',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Delete an electronic address',
    description: 'Delete an electronic address\n',
    successStatus: 204,
    successDescription: 'Electronic Address was deleted',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/licenses',
    tags: ['Organisations Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(LicenseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsPartyIdLicenses = os
  .route({
    method: 'POST',
    path: '/organisations/{partyId}/licenses',
    tags: ['Organisations Licenses'],
    summary: 'Create a license',
    description: 'Create a license\n',
    successStatus: 201,
    successDescription: 'License was created',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdLicensesProductId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/licenses/{productId}',
    tags: ['Organisations Licenses'],
    summary: 'Retrieve a license',
    description: 'Retrieve a license\n',
    successDescription: 'License was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyIdLicensesProductId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}/licenses/{productId}',
    tags: ['Organisations Licenses'],
    summary: 'Update a license',
    description: 'Update a license\n',
    successDescription: 'License was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyIdLicensesProductId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}/licenses/{productId}',
    tags: ['Organisations Licenses'],
    summary: 'Delete a license',
    description: 'Delete a license\n',
    successStatus: 204,
    successDescription: 'License was deleted',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/roles',
    tags: ['Organisations Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(PartyRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postOrganisationsPartyIdRoles = os
  .route({
    method: 'POST',
    path: '/organisations/{partyId}/roles',
    tags: ['Organisations Roles'],
    summary: 'Create a role',
    description: 'Create a role\n',
    successStatus: 201,
    successDescription: 'Role was created',
  })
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
      relatedPartyId: PartyIdSchema.meta({ description: "The related party's unique identifier." }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdRolesRoleId = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/roles/{roleId}',
    tags: ['Organisations Roles'],
    summary: 'Retrieve a role',
    description: 'Retrieve a role\n',
    successDescription: 'Role was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), roleId: z.string() }))
  .output(PartyRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putOrganisationsPartyIdRolesRoleId = os
  .route({
    method: 'PUT',
    path: '/organisations/{partyId}/roles/{roleId}',
    tags: ['Organisations Roles'],
    summary: 'Update a role',
    description: 'Update a role\n',
    successDescription: 'Role was updated',
  })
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
      relatedPartyId: PartyIdSchema.meta({ description: "The related party's unique identifier." }),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteOrganisationsPartyIdRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/organisations/{partyId}/roles/{roleId}',
    tags: ['Organisations Roles'],
    summary: 'Delete a role',
    description: 'Delete a role\n',
    successStatus: 204,
    successDescription: 'Role was deleted',
  })
  .input(z.object({ partyId: z.string(), roleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
