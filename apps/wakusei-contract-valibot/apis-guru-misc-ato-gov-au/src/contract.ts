import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
    .output(v.array(BusinessNameSchema)),
  getClassificationsAddressTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/address-types',
      tags: ['Address Types'],
      summary: 'Retrieve a list of address types',
      successDescription: 'Address types were retrieved successfully',
    })
    .output(
      v.pipe(
        v.array(AddressTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(BusinessNameLifecycleStateSchema),
        v.metadata({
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
      v.pipe(
        v.array(ElectronicAddressTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(GenderSchema),
        v.metadata({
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
      v.pipe(
        v.array(LegalEntityTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(LicenseLifecycleStateSchema),
        v.metadata({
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
      v.pipe(
        v.array(LicenseTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(NameDirectionSchema),
        v.metadata({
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
      v.pipe(
        v.array(NamePrefixSchema),
        v.metadata({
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
      v.pipe(
        v.array(NameTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(RegisteredIdentifierTypeSchema),
        v.metadata({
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
      v.pipe(
        v.array(RoleSchema),
        v.metadata({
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
    .input(v.object({ dateOfBirth: v.optional(v.string()), placeOfBirth: v.optional(v.string()) }))
    .output(v.array(IndividualSchema)),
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
    .input(v.object({ partyId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addresses: v.optional(v.array(IndividualAddressSchema)),
        dateOfBirth: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
          ),
          v.metadata({ examples: ['1979-01-13'] }),
        ),
        electronicAddresses: v.optional(v.array(ElectronicAddressSchema)),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        gender: v.optional(
          v.pipe(
            v.optional(v.picklist(['Female', 'Male', 'Not Applicable', 'Not Known']), 'Male'),
            v.description("The individual's gender."),
          ),
        ),
        id: v.optional(
          v.pipe(
            PartyIdSchema,
            v.description("The party's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        names: v.optional(v.array(IndividualNameSchema)),
        placeOfBirth: v.pipe(
          v.string(),
          v.description("The individual's place of birth, for example, `Tamworth`."),
          v.metadata({ examples: ['Tamworth'] }),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string() })),
  getIndividualsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/addresses',
      tags: ['Individuals Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(AddressSchema)),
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
      v.object({
        partyId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() })),
  getIndividualsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/business-names',
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(BusinessNameSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() }))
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
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() })),
  getIndividualsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/electronic-addresses',
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(ElectronicAddressSchema)),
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
      v.object({
        partyId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.optional(
          v.pipe(
            v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
            v.description('The electronic address type.'),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.optional(
          v.pipe(
            v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
            v.description('The electronic address type.'),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() })),
  getIndividualsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/licenses',
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(LicenseSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Australian Financial Services License', 'License 2B']),
              'Australian Financial Services License',
            ),
            v.description('The license type.'),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() }))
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
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Australian Financial Services License', 'License 2B']),
              'Australian Financial Services License',
            ),
            v.description('The license type.'),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() })),
  getIndividualsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/roles',
      tags: ['Individuals Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(PartyRoleSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
              'Employee',
            ),
            v.description("The party's role type."),
          ),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'Association',
                'Company',
                'Employer',
                'Organisation',
                'Partnership',
                'Trust',
              ]),
              'Employer',
            ),
            v.description("The related party's role type."),
          ),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), roleId: v.string() }))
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
      v.object({
        partyId: v.string(),
        roleId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
              'Employee',
            ),
            v.description("The party's role type."),
          ),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'Association',
                'Company',
                'Employer',
                'Organisation',
                'Partnership',
                'Trust',
              ]),
              'Employer',
            ),
            v.description("The related party's role type."),
          ),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), roleId: v.string() })),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['Licenses'],
      summary: 'Retrieve a list of licenses',
      description: 'Retrieve a list of licenses\n',
      successDescription: 'A list of licenses was retrieved successfully',
    })
    .output(v.array(LicenseSchema)),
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
      v.object({
        registeredIdentifier: v.optional(v.string()),
        identifier: v.optional(v.string()),
      }),
    )
    .output(v.array(OrganisationSchema)),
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
    .input(v.object({ partyId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addresses: v.optional(v.array(OrganisationAddressSchema)),
        electronicAddresses: v.optional(v.array(ElectronicAddressSchema)),
        establishmentDate: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.description(
            "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
          ),
          v.metadata({ examples: ['1928-03-03'] }),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            PartyIdSchema,
            v.description("The party's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        legalEntityType: v.pipe(
          v.optional(v.picklist(['Company', 'Partnership', 'Trust', 'Joint Venture']), 'Company'),
          v.description("The organisation's legal entity type."),
        ),
        names: v.optional(v.array(OrganisationNameSchema)),
        registeredIdentifiers: v.optional(v.array(RegisteredIdentifierSchema)),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string() })),
  getOrganisationsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/addresses',
      tags: ['Organisations Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(AddressSchema)),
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
      v.object({
        partyId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        city: v.optional(
          v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
        ),
        country: v.optional(
          v.pipe(
            v.string(),
            v.description('The country.'),
            v.metadata({ examples: ['Australia'] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        line1: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 1.'),
            v.metadata({ examples: ['Level 7'] }),
          ),
        ),
        line2: v.optional(
          v.pipe(
            v.string(),
            v.description('The address line 2.'),
            v.metadata({ examples: ['21 Genge Street'] }),
          ),
        ),
        line3: v.optional(
          v.pipe(v.string(), v.description('The address line 3.'), v.metadata({ examples: [''] })),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The address name.'),
            v.metadata({ examples: ['Kembery Building'] }),
          ),
        ),
        postalCode: v.optional(
          v.pipe(v.string(), v.description('The postal code.'), v.metadata({ examples: ['2601'] })),
        ),
        suburb: v.optional(
          v.pipe(v.string(), v.description('The suburb.'), v.metadata({ examples: ['Civic'] })),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() })),
  getOrganisationsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/business-names',
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(BusinessNameSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() }))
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
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The business name.'),
            v.metadata({ examples: ['XYZ Technology Ventures'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() })),
  getOrganisationsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/electronic-addresses',
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(ElectronicAddressSchema)),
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
      v.object({
        partyId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.optional(
          v.pipe(
            v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
            v.description('The electronic address type.'),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
      v.object({
        partyId: v.string(),
        addressId: v.string(),
        areaCode: v.optional(
          v.pipe(
            v.string(),
            v.description('The area code, for example, "02".'),
            v.metadata({ examples: ['02'] }),
          ),
        ),
        countryPrefix: v.optional(
          v.pipe(
            v.string(),
            v.description('The country prefix, for example, "61".'),
            v.metadata({ examples: ['61'] }),
          ),
        ),
        electronicAddressType: v.optional(
          v.pipe(
            v.optional(v.picklist(['Email', 'Fax', 'Landline', 'Mobile', 'Website']), 'Landline'),
            v.description('The electronic address type.'),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('The email address, for example, "robert.ferguson@ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        extension: v.optional(
          v.pipe(
            v.string(),
            v.description('The extension number, for example, "4453".'),
            v.metadata({ examples: [''] }),
          ),
        ),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            AddressIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        number: v.optional(
          v.pipe(
            v.string(),
            v.description('The number, for example, "62164453".'),
            v.metadata({ examples: ['62164453'] }),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The website address, for example, "https://ato.gov.au".'),
            v.metadata({ examples: [''] }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), addressId: v.string() })),
  getOrganisationsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/licenses',
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(LicenseSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Australian Financial Services License', 'License 2B']),
              'Australian Financial Services License',
            ),
            v.description('The license type.'),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() }))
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
      v.object({
        partyId: v.string(),
        productId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['1979-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            ResourceIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        licenseType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Australian Financial Services License', 'License 2B']),
              'Australian Financial Services License',
            ),
            v.description('The license type.'),
          ),
        ),
        lifecycleState: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Approved', 'Expired', 'Issued', 'Pending Approval', 'Suspended']),
              'Pending Approval',
            ),
            v.description("The business name's lifecycle state."),
          ),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), productId: v.string() })),
  getOrganisationsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/roles',
      tags: ['Organisations Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(v.object({ partyId: v.string() }))
    .output(v.array(PartyRoleSchema)),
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
      v.object({
        partyId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
              'Employee',
            ),
            v.description("The party's role type."),
          ),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'Association',
                'Company',
                'Employer',
                'Organisation',
                'Partnership',
                'Trust',
              ]),
              'Employer',
            ),
            v.description("The related party's role type."),
          ),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), roleId: v.string() }))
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
      v.object({
        partyId: v.string(),
        roleId: v.string(),
        fromDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: ['2016-01-13T09:05:06+10:00'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            RoleIdSchema,
            v.description("The resource's unique identifier."),
            v.metadata({ readOnly: true }),
          ),
        ),
        partyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist(['Director', 'Employee', 'Member', 'Partner', 'Trustee']),
              'Employee',
            ),
            v.description("The party's role type."),
          ),
        ),
        relatedPartyId: v.pipe(
          PartyIdSchema,
          v.description("The related party's unique identifier."),
        ),
        relatedPartyRoleType: v.optional(
          v.pipe(
            v.optional(
              v.picklist([
                'Association',
                'Company',
                'Employer',
                'Organisation',
                'Partnership',
                'Trust',
              ]),
              'Employer',
            ),
            v.description("The related party's role type."),
          ),
        ),
        relationshipType: v.pipe(
          v.optional(
            v.picklist(['Directorship', 'Employment', 'Membership', 'Partnership', 'Trusteeship']),
            'Employment',
          ),
          v.description('The relationship type.'),
        ),
        toDate: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
            ),
            v.metadata({ examples: [''], readOnly: true }),
          ),
        ),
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
    .input(v.object({ partyId: v.string(), roleId: v.string() })),
}
