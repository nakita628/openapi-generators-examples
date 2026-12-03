import { os } from '@orpc/server'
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

export const getIndividuals = os
  .route({
    method: 'GET',
    path: '/individuals',
    tags: ['Individuals'],
    summary: 'Retrieve a list of individuals',
    description: 'Retrieve a list of individuals\n',
    successDescription: 'A list of individuals was retrieved successfully',
  })
  .input(
    z.object({ dateOfBirth: z.string().exactOptional(), placeOfBirth: z.string().exactOptional() }),
  )
  .output(z.array(IndividualSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividuals = os
  .route({
    method: 'POST',
    path: '/individuals',
    tags: ['Individuals'],
    summary: 'Create an individual',
    description: 'Create an individual\n',
    successStatus: 201,
    successDescription: 'Individual was created',
  })
  .input(IndividualSchema)
  .output(IndividualSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}',
    tags: ['Individuals'],
    summary: 'Retrieve an individual',
    description: 'Retrieve an individual with the specified identifier\n',
    successDescription: 'Individual was retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(IndividualSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}',
    tags: ['Individuals'],
    summary: 'Update an individual',
    description: 'Update an individual\n',
    successDescription: 'Individual was updated',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteIndividualsPartyId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}',
    tags: ['Individuals'],
    summary: 'Delete an individual',
    description: 'Delete an individual with the specified identifier\n',
    successStatus: 204,
    successDescription: 'Individual was deleted',
  })
  .input(z.object({ partyId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(AddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividualsPartyIdAddresses = os
  .route({
    method: 'POST',
    path: '/individuals/{partyId}/addresses',
    tags: ['Individuals Addresses'],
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

export const getIndividualsPartyIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses/{addressId}',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieve an address\n',
    successDescription: 'Address was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .output(AddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyIdAddressesAddressId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}/addresses/{addressId}',
    tags: ['Individuals Addresses'],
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

export const deleteIndividualsPartyIdAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}/addresses/{addressId}',
    tags: ['Individuals Addresses'],
    summary: 'Delete an address',
    description: 'Delete an address\n',
    successStatus: 204,
    successDescription: 'Address was deleted',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(BusinessNameSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividualsPartyIdBusinessNames = os
  .route({
    method: 'POST',
    path: '/individuals/{partyId}/business-names',
    tags: ['Individuals Business Names'],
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

export const getIndividualsPartyIdBusinessNamesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names/{productId}',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a business name',
    description: 'Retrieve a business name\n',
    successDescription: 'Business Name was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .output(BusinessNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyIdBusinessNamesProductId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}/business-names/{productId}',
    tags: ['Individuals Business Names'],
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

export const deleteIndividualsPartyIdBusinessNamesProductId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}/business-names/{productId}',
    tags: ['Individuals Business Names'],
    summary: 'Delete a business name',
    description: 'Delete a business name\n',
    successStatus: 204,
    successDescription: 'Address was deleted',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(ElectronicAddressSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividualsPartyIdElectronicAddresses = os
  .route({
    method: 'POST',
    path: '/individuals/{partyId}/electronic-addresses',
    tags: ['Individuals Electronic Addresses'],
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

export const getIndividualsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses/{addressId}',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve an electronic address',
    description: 'Retrieve an electronic address\n',
    successDescription: 'Electronic Address was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .output(ElectronicAddressSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}/electronic-addresses/{addressId}',
    tags: ['Individuals Electronic Addresses'],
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

export const deleteIndividualsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}/electronic-addresses/{addressId}',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Delete an electronic address',
    description: 'Delete an electronic address\n',
    successStatus: 204,
    successDescription: 'Electronic Address was deleted',
  })
  .input(z.object({ partyId: z.string(), addressId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(LicenseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividualsPartyIdLicenses = os
  .route({
    method: 'POST',
    path: '/individuals/{partyId}/licenses',
    tags: ['Individuals Licenses'],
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

export const getIndividualsPartyIdLicensesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses/{productId}',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a license',
    description: 'Retrieve a license\n',
    successDescription: 'License was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .output(LicenseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyIdLicensesProductId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}/licenses/{productId}',
    tags: ['Individuals Licenses'],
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

export const deleteIndividualsPartyIdLicensesProductId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}/licenses/{productId}',
    tags: ['Individuals Licenses'],
    summary: 'Delete a license',
    description: 'Delete a license\n',
    successStatus: 204,
    successDescription: 'License was deleted',
  })
  .input(z.object({ partyId: z.string(), productId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(z.object({ partyId: z.string() }))
  .output(z.array(PartyRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postIndividualsPartyIdRoles = os
  .route({
    method: 'POST',
    path: '/individuals/{partyId}/roles',
    tags: ['Individuals Roles'],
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

export const getIndividualsPartyIdRolesRoleId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles/{roleId}',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a role',
    description: 'Retrieve a role\n',
    successDescription: 'Role was retrieved successfully',
  })
  .input(z.object({ partyId: z.string(), roleId: z.string() }))
  .output(PartyRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putIndividualsPartyIdRolesRoleId = os
  .route({
    method: 'PUT',
    path: '/individuals/{partyId}/roles/{roleId}',
    tags: ['Individuals Roles'],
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

export const deleteIndividualsPartyIdRolesRoleId = os
  .route({
    method: 'DELETE',
    path: '/individuals/{partyId}/roles/{roleId}',
    tags: ['Individuals Roles'],
    summary: 'Delete a role',
    description: 'Delete a role\n',
    successStatus: 204,
    successDescription: 'Role was deleted',
  })
  .input(z.object({ partyId: z.string(), roleId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
