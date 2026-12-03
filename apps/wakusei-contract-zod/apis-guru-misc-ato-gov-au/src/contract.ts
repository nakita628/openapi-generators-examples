import { oc } from '@orpc/contract'
import * as z from 'zod'
import {
  AddressIdSchema,
  AddressSchema,
  AddressTypeSchema,
  BusinessNameLifecycleStateSchema,
  BusinessNameSchema,
  ElectronicAddressSchema,
  ElectronicAddressTypeSchema,
  GenderSchema,
  IndividualAddressSchema,
  IndividualNameSchema,
  IndividualSchema,
  LegalEntityTypeSchema,
  LicenseLifecycleStateSchema,
  LicenseSchema,
  LicenseTypeSchema,
  NameDirectionSchema,
  NamePrefixSchema,
  NameTypeSchema,
  OrganisationAddressSchema,
  OrganisationNameSchema,
  OrganisationSchema,
  PartyIdSchema,
  PartyRoleSchema,
  RegisteredIdentifierSchema,
  RegisteredIdentifierTypeSchema,
  ResourceIdSchema,
  RoleIdSchema,
  RoleSchema,
} from './components'

export const contract = {
  getBusinessNames: oc
    .route({
      method: 'GET',
      path: '/business-names',
      tags: ['Business Names'],
      summary: 'Retrieve a list of business names',
      description: 'Retrieve a list of business names\n',
      successDescription: 'A list of business names was retrieved successfully',
    })
    .output(z.array(BusinessNameSchema)),
  getClassificationsAddressTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/address-types',
      tags: ['Address Types'],
      summary: 'Retrieve a list of address types',
      successDescription: 'Address types were retrieved successfully',
    })
    .output(
      z.array(AddressTypeSchema).meta({
        examples: [
          [
            {
              description:
                'The address at which an individual or organisation receives letters or packages.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Mailing',
            },
            {
              description: 'The main location where work is conducted.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Principal Place of Business',
            },
          ],
        ],
      }),
    ),
  getClassificationsBusinessNameLifecycleStates: oc
    .route({
      method: 'GET',
      path: '/classifications/business-name-lifecycle-states',
      tags: ['Business Name Lifecycle States'],
      summary: 'Retrieve a list of business name lifecycle states',
      successDescription: 'Business name lifecycle states were retrieved successfully',
    })
    .output(
      z.array(BusinessNameLifecycleStateSchema).meta({
        examples: [
          [
            {
              description: 'The Business Name has been approved.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Approved',
            },
            {
              description: 'The Business Name has expired.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Expired',
            },
            {
              description: 'The Business Name has been issued.',
              id: '123e4567-e89b-12d3-a456-426655440003',
              name: 'Issued',
            },
            {
              description: 'The Business Name is pending approval.',
              id: '123e4567-e89b-12d3-a456-426655440004',
              name: 'Pending Approval',
            },
            {
              description: 'The Business Name has been suspended.',
              id: '123e4567-e89b-12d3-a456-426655440005',
              name: 'Suspended',
            },
          ],
        ],
      }),
    ),
  getClassificationsElectronicAddressTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/electronic-address-types',
      tags: ['Electronic Address Types'],
      summary: 'Retrieve a list of electronic address types',
      successDescription: 'Electronic address types were retrieved successfully',
    })
    .output(
      z.array(ElectronicAddressTypeSchema).meta({
        examples: [
          [
            {
              description: 'An address used to send and receive emails.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Email',
            },
            {
              description: 'A number used to send and receive faxes.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Fax',
            },
          ],
        ],
      }),
    ),
  getClassificationsGenders: oc
    .route({
      method: 'GET',
      path: '/classifications/genders',
      tags: ['Genders'],
      summary: 'Retrieve a list of genders',
      successDescription: 'Genders were retrieved successfully',
    })
    .output(
      z.array(GenderSchema).meta({
        examples: [
          [
            { gender: 'Not Known', id: '123e4567-e89b-12d3-a456-426655440001' },
            { gender: 'Male', id: '123e4567-e89b-12d3-a456-426655440002' },
            { gender: 'Female', id: '123e4567-e89b-12d3-a456-426655440003' },
            { gender: 'Not Applicable', id: '123e4567-e89b-12d3-a456-426655440004' },
          ],
        ],
      }),
    ),
  getClassificationsLegalEntityTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/legal-entity-types',
      tags: ['Legal Entity Types'],
      summary: 'Retrieve a list of legal entity types',
      successDescription: 'Legal entity types were retrieved successfully',
    })
    .output(
      z.array(LegalEntityTypeSchema).meta({
        examples: [
          [
            {
              description:
                "If you operate as a sole trader, you're responsible for all aspects of the business, including any debts the business incurs.",
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Sole Trader',
            },
            {
              description:
                'A partnership is two or more individuals or organisations who do business as partners or receive income jointly.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Partnership',
            },
            {
              description:
                'A joint venture is two or more people or entities who join to do business together for a particular purpose, usually a single project, rather than as an ongoing business.',
              id: '123e4567-e89b-12d3-a456-426655440003',
              name: 'Joint Venture',
            },
            {
              description:
                'A company is a separate legal entity. This means it has the same rights as a natural person and can incur debt, sue and be sued.',
              id: '123e4567-e89b-12d3-a456-426655440004',
              name: 'Company',
            },
            {
              description:
                'A trust is an obligation imposed on a person – the trustee – to hold property or assets (e.g. business assets) for the benefit of others (known as beneficiaries).',
              id: '123e4567-e89b-12d3-a456-426655440005',
              name: 'Trust',
            },
          ],
        ],
      }),
    ),
  getClassificationsLicenseLifecycleStates: oc
    .route({
      method: 'GET',
      path: '/classifications/license-lifecycle-states',
      tags: ['License Lifecycle States'],
      summary: 'Retrieve a list of license lifecycle states',
      successDescription: 'License lifecycle states were retrieved successfully',
    })
    .output(
      z.array(LicenseLifecycleStateSchema).meta({
        examples: [
          [
            {
              description: 'The License has been approved.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Approved',
            },
            {
              description: 'The License has expired.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Expired',
            },
            {
              description: 'The License has been issued.',
              id: '123e4567-e89b-12d3-a456-426655440003',
              name: 'Issued',
            },
            {
              description: 'The License is pending approval.',
              id: '123e4567-e89b-12d3-a456-426655440004',
              name: 'Pending Approval',
            },
            {
              description: 'The License has been suspended.',
              id: '123e4567-e89b-12d3-a456-426655440005',
              name: 'Suspended',
            },
          ],
        ],
      }),
    ),
  getClassificationsLicenseTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/license-types',
      tags: ['License Types'],
      summary: 'Retrieve a list of license types',
      successDescription: 'License types were retrieved successfully',
    })
    .output(
      z.array(LicenseTypeSchema).meta({
        examples: [
          [
            {
              description:
                'To conduct a financial services business in Australia, you must have an Australian Financial Services (AFS) licence.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Australian Financial Services License',
            },
            {
              description: 'To conduct a <insert-name-here> business you must have a 2B licence.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: '2B License',
            },
          ],
        ],
      }),
    ),
  getClassificationsNameDirections: oc
    .route({
      method: 'GET',
      path: '/classifications/name-directions',
      tags: ['Name Directions'],
      summary: 'Retrieve a list of name directions',
      successDescription: 'Name directions were retrieved successfully',
    })
    .output(
      z.array(NameDirectionSchema).meta({
        examples: [
          [
            {
              description: 'The full name or formal salutation is rendered left to right.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'left-to-right',
            },
            {
              description: 'The full name or formal salutation is rendered right to left.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'right-to-left',
            },
          ],
        ],
      }),
    ),
  getClassificationsNamePrefixes: oc
    .route({
      method: 'GET',
      path: '/classifications/name-prefixes',
      tags: ['Name Prefixes'],
      summary: 'Retrieve a list of name prefixes',
      successDescription: 'Name prefixes were retrieved successfully',
    })
    .output(
      z.array(NamePrefixSchema).meta({
        examples: [
          [
            {
              description:
                'A title used before a family name or formal salutation to address a man.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Mr',
            },
            {
              description:
                'A title used before a family name or formal salutation to address a woman.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Ms',
            },
          ],
        ],
      }),
    ),
  getClassificationsNameTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/name-types',
      tags: ['Name Types'],
      summary: 'Retrieve a list of name types',
      successDescription: 'Name types were retrieved successfully',
    })
    .output(
      z.array(NameTypeSchema).meta({
        examples: [
          [
            {
              description: 'An alternate name used by a party.',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'Alias',
            },
            {
              description: 'The primary name used by a party.',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'Principal Name',
            },
          ],
        ],
      }),
    ),
  getClassificationsRegisteredIdentifierTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/registered-identifier-types',
      tags: ['Registered Identifier Types'],
      summary: 'Retrieve a list of registered identifier types',
      successDescription: 'Registered identifier types were retrieved successfully',
    })
    .output(
      z.array(RegisteredIdentifierTypeSchema).meta({
        examples: [
          [
            {
              description:
                'An Australian Business Number (ABN) is a unique eleven-character number issued by the Australian Business Register (ABR).',
              id: '123e4567-e89b-12d3-a456-426655440001',
              name: 'ABN',
            },
            {
              description:
                'An Australian Company Number (ACN) is a unique nine-character number issued by the Australian Securities and Investments Commission (ASIC).',
              id: '123e4567-e89b-12d3-a456-426655440002',
              name: 'ACN',
            },
          ],
        ],
      }),
    ),
  getClassificationsRoles: oc
    .route({
      method: 'GET',
      path: '/classifications/roles',
      tags: ['Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .output(
      z.array(RoleSchema).meta({
        examples: [
          [
            {
              id: '123e4567-e89b-12d3-a456-426655440001',
              reciprocalRole: 'Company',
              reciprocalRoleDescription: 'An incorporated legal entity.',
              relationship: 'Directorship',
              role: 'Director',
              roleDescription:
                "An individual responsible for managing a company's business activities.",
            },
            {
              id: '123e4567-e89b-12d3-a456-426655440002',
              reciprocalRole: 'Employer',
              reciprocalRoleDescription: 'An individual or organisation that employs people.',
              relationship: 'Employment',
              role: 'Employee',
              roleDescription: 'An individual employed for wages or salary.',
            },
          ],
        ],
      }),
    ),
  getIndividuals: oc
    .route({
      method: 'GET',
      path: '/individuals',
      tags: ['Individuals'],
      summary: 'Retrieve a list of individuals',
      description: 'Retrieve a list of individuals\n',
      successDescription: 'A list of individuals was retrieved successfully',
    })
    .input(
      z.object({
        dateOfBirth: z.string().exactOptional(),
        placeOfBirth: z.string().exactOptional(),
      }),
    )
    .output(z.array(IndividualSchema)),
  postIndividuals: oc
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
    .output(IndividualSchema),
  getIndividualsPartyId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}',
      tags: ['Individuals'],
      summary: 'Retrieve an individual',
      description: 'Retrieve an individual with the specified identifier\n',
      successDescription: 'Individual was retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(IndividualSchema),
  putIndividualsPartyId: oc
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
    .output(IndividualSchema),
  deleteIndividualsPartyId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}',
      tags: ['Individuals'],
      summary: 'Delete an individual',
      description: 'Delete an individual with the specified identifier\n',
      successStatus: 204,
      successDescription: 'Individual was deleted',
    })
    .input(z.object({ partyId: z.string() })),
  getIndividualsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/addresses',
      tags: ['Individuals Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(AddressSchema)),
  postIndividualsPartyIdAddresses: oc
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
    .output(AddressSchema),
  getIndividualsPartyIdAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/addresses/{addressId}',
      tags: ['Individuals Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieve an address\n',
      successDescription: 'Address was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(AddressSchema),
  putIndividualsPartyIdAddressesAddressId: oc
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
    .output(AddressSchema),
  deleteIndividualsPartyIdAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}/addresses/{addressId}',
      tags: ['Individuals Addresses'],
      summary: 'Delete an address',
      description: 'Delete an address\n',
      successStatus: 204,
      successDescription: 'Address was deleted',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() })),
  getIndividualsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/business-names',
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(BusinessNameSchema)),
  postIndividualsPartyIdBusinessNames: oc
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
    .output(BusinessNameSchema),
  getIndividualsPartyIdBusinessNamesProductId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/business-names/{productId}',
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a business name',
      description: 'Retrieve a business name\n',
      successDescription: 'Business Name was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(BusinessNameSchema),
  putIndividualsPartyIdBusinessNamesProductId: oc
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
    .output(BusinessNameSchema),
  deleteIndividualsPartyIdBusinessNamesProductId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}/business-names/{productId}',
      tags: ['Individuals Business Names'],
      summary: 'Delete a business name',
      description: 'Delete a business name\n',
      successStatus: 204,
      successDescription: 'Address was deleted',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() })),
  getIndividualsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/electronic-addresses',
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(ElectronicAddressSchema)),
  postIndividualsPartyIdElectronicAddresses: oc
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
    .output(ElectronicAddressSchema),
  getIndividualsPartyIdElectronicAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/electronic-addresses/{addressId}',
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve an electronic address',
      description: 'Retrieve an electronic address\n',
      successDescription: 'Electronic Address was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(ElectronicAddressSchema),
  putIndividualsPartyIdElectronicAddressesAddressId: oc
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
    .output(ElectronicAddressSchema),
  deleteIndividualsPartyIdElectronicAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}/electronic-addresses/{addressId}',
      tags: ['Individuals Electronic Addresses'],
      summary: 'Delete an electronic address',
      description: 'Delete an electronic address\n',
      successStatus: 204,
      successDescription: 'Electronic Address was deleted',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() })),
  getIndividualsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/licenses',
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(LicenseSchema)),
  postIndividualsPartyIdLicenses: oc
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
    .output(LicenseSchema),
  getIndividualsPartyIdLicensesProductId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/licenses/{productId}',
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a license',
      description: 'Retrieve a license\n',
      successDescription: 'License was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(LicenseSchema),
  putIndividualsPartyIdLicensesProductId: oc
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
    .output(LicenseSchema),
  deleteIndividualsPartyIdLicensesProductId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}/licenses/{productId}',
      tags: ['Individuals Licenses'],
      summary: 'Delete a license',
      description: 'Delete a license\n',
      successStatus: 204,
      successDescription: 'License was deleted',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() })),
  getIndividualsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/roles',
      tags: ['Individuals Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(PartyRoleSchema)),
  postIndividualsPartyIdRoles: oc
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
    .output(PartyRoleSchema),
  getIndividualsPartyIdRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/roles/{roleId}',
      tags: ['Individuals Roles'],
      summary: 'Retrieve a role',
      description: 'Retrieve a role\n',
      successDescription: 'Role was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .output(PartyRoleSchema),
  putIndividualsPartyIdRolesRoleId: oc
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
    .output(PartyRoleSchema),
  deleteIndividualsPartyIdRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/individuals/{partyId}/roles/{roleId}',
      tags: ['Individuals Roles'],
      summary: 'Delete a role',
      description: 'Delete a role\n',
      successStatus: 204,
      successDescription: 'Role was deleted',
    })
    .input(z.object({ partyId: z.string(), roleId: z.string() })),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['Licenses'],
      summary: 'Retrieve a list of licenses',
      description: 'Retrieve a list of licenses\n',
      successDescription: 'A list of licenses was retrieved successfully',
    })
    .output(z.array(LicenseSchema)),
  getOrganisations: oc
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
    .output(z.array(OrganisationSchema)),
  postOrganisations: oc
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
    .output(OrganisationSchema),
  getOrganisationsPartyId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}',
      tags: ['Organisations'],
      summary: 'Retrieve an organisation',
      description: 'Retrieve an organisation with the specified identifier\n',
      successDescription: 'Individual was retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(OrganisationSchema),
  putOrganisationsPartyId: oc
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
    .output(OrganisationSchema),
  deleteOrganisationsPartyId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}',
      tags: ['Organisations'],
      summary: 'Delete an organisation',
      description: 'Delete an organisation with the specified identifier\n',
      successStatus: 204,
      successDescription: 'Organisation was deleted',
    })
    .input(z.object({ partyId: z.string() })),
  getOrganisationsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/addresses',
      tags: ['Organisations Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(AddressSchema)),
  postOrganisationsPartyIdAddresses: oc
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
    .output(AddressSchema),
  getOrganisationsPartyIdAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/addresses/{addressId}',
      tags: ['Organisations Addresses'],
      summary: 'Retrieve an address',
      description: 'Retrieve an address\n',
      successDescription: 'Address was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(AddressSchema),
  putOrganisationsPartyIdAddressesAddressId: oc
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
    .output(AddressSchema),
  deleteOrganisationsPartyIdAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}/addresses/{addressId}',
      tags: ['Organisations Addresses'],
      summary: 'Delete an address',
      description: 'Delete an address\n',
      successStatus: 204,
      successDescription: 'Address was deleted',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() })),
  getOrganisationsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/business-names',
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(BusinessNameSchema)),
  postOrganisationsPartyIdBusinessNames: oc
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
    .output(BusinessNameSchema),
  getOrganisationsPartyIdBusinessNamesProductId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/business-names/{productId}',
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a business name',
      description: 'Retrieve a business name\n',
      successDescription: 'Business Name was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(BusinessNameSchema),
  putOrganisationsPartyIdBusinessNamesProductId: oc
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
    .output(BusinessNameSchema),
  deleteOrganisationsPartyIdBusinessNamesProductId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}/business-names/{productId}',
      tags: ['Organisations Business Names'],
      summary: 'Delete a business name',
      description: 'Delete a business name\n',
      successStatus: 204,
      successDescription: 'Address was deleted',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() })),
  getOrganisationsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/electronic-addresses',
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(ElectronicAddressSchema)),
  postOrganisationsPartyIdElectronicAddresses: oc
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
    .output(ElectronicAddressSchema),
  getOrganisationsPartyIdElectronicAddressesAddressId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/electronic-addresses/{addressId}',
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve an electronic address',
      description: 'Retrieve an electronic address\n',
      successDescription: 'Electronic address was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() }))
    .output(ElectronicAddressSchema),
  putOrganisationsPartyIdElectronicAddressesAddressId: oc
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
    .output(ElectronicAddressSchema),
  deleteOrganisationsPartyIdElectronicAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}/electronic-addresses/{addressId}',
      tags: ['Organisations Electronic Addresses'],
      summary: 'Delete an electronic address',
      description: 'Delete an electronic address\n',
      successStatus: 204,
      successDescription: 'Electronic Address was deleted',
    })
    .input(z.object({ partyId: z.string(), addressId: z.string() })),
  getOrganisationsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/licenses',
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(LicenseSchema)),
  postOrganisationsPartyIdLicenses: oc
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
    .output(LicenseSchema),
  getOrganisationsPartyIdLicensesProductId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/licenses/{productId}',
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a license',
      description: 'Retrieve a license\n',
      successDescription: 'License was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() }))
    .output(LicenseSchema),
  putOrganisationsPartyIdLicensesProductId: oc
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
    .output(LicenseSchema),
  deleteOrganisationsPartyIdLicensesProductId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}/licenses/{productId}',
      tags: ['Organisations Licenses'],
      summary: 'Delete a license',
      description: 'Delete a license\n',
      successStatus: 204,
      successDescription: 'License was deleted',
    })
    .input(z.object({ partyId: z.string(), productId: z.string() })),
  getOrganisationsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/roles',
      tags: ['Organisations Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(z.object({ partyId: z.string() }))
    .output(z.array(PartyRoleSchema)),
  postOrganisationsPartyIdRoles: oc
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
    .output(PartyRoleSchema),
  getOrganisationsPartyIdRolesRoleId: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/roles/{roleId}',
      tags: ['Organisations Roles'],
      summary: 'Retrieve a role',
      description: 'Retrieve a role\n',
      successDescription: 'Role was retrieved successfully',
    })
    .input(z.object({ partyId: z.string(), roleId: z.string() }))
    .output(PartyRoleSchema),
  putOrganisationsPartyIdRolesRoleId: oc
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
    .output(PartyRoleSchema),
  deleteOrganisationsPartyIdRolesRoleId: oc
    .route({
      method: 'DELETE',
      path: '/organisations/{partyId}/roles/{roleId}',
      tags: ['Organisations Roles'],
      summary: 'Delete a role',
      description: 'Delete a role\n',
      successStatus: 204,
      successDescription: 'Role was deleted',
    })
    .input(z.object({ partyId: z.string(), roleId: z.string() })),
}
