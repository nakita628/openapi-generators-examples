import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
    .output(type(BusinessNameSchema).array()),
  getClassificationsAddressTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/address-types',
      tags: ['Address Types'],
      summary: 'Retrieve a list of address types',
      successDescription: 'Address types were retrieved successfully',
    })
    .output(type(AddressTypeSchema).array()),
  getClassificationsBusinessNameLifecycleStates: oc
    .route({
      method: 'GET',
      path: '/classifications/business-name-lifecycle-states',
      tags: ['Business Name Lifecycle States'],
      summary: 'Retrieve a list of business name lifecycle states',
      successDescription: 'Business name lifecycle states were retrieved successfully',
    })
    .output(type(BusinessNameLifecycleStateSchema).array()),
  getClassificationsElectronicAddressTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/electronic-address-types',
      tags: ['Electronic Address Types'],
      summary: 'Retrieve a list of electronic address types',
      successDescription: 'Electronic address types were retrieved successfully',
    })
    .output(type(ElectronicAddressTypeSchema).array()),
  getClassificationsGenders: oc
    .route({
      method: 'GET',
      path: '/classifications/genders',
      tags: ['Genders'],
      summary: 'Retrieve a list of genders',
      successDescription: 'Genders were retrieved successfully',
    })
    .output(type(GenderSchema).array()),
  getClassificationsLegalEntityTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/legal-entity-types',
      tags: ['Legal Entity Types'],
      summary: 'Retrieve a list of legal entity types',
      successDescription: 'Legal entity types were retrieved successfully',
    })
    .output(type(LegalEntityTypeSchema).array()),
  getClassificationsLicenseLifecycleStates: oc
    .route({
      method: 'GET',
      path: '/classifications/license-lifecycle-states',
      tags: ['License Lifecycle States'],
      summary: 'Retrieve a list of license lifecycle states',
      successDescription: 'License lifecycle states were retrieved successfully',
    })
    .output(type(LicenseLifecycleStateSchema).array()),
  getClassificationsLicenseTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/license-types',
      tags: ['License Types'],
      summary: 'Retrieve a list of license types',
      successDescription: 'License types were retrieved successfully',
    })
    .output(type(LicenseTypeSchema).array()),
  getClassificationsNameDirections: oc
    .route({
      method: 'GET',
      path: '/classifications/name-directions',
      tags: ['Name Directions'],
      summary: 'Retrieve a list of name directions',
      successDescription: 'Name directions were retrieved successfully',
    })
    .output(type(NameDirectionSchema).array()),
  getClassificationsNamePrefixes: oc
    .route({
      method: 'GET',
      path: '/classifications/name-prefixes',
      tags: ['Name Prefixes'],
      summary: 'Retrieve a list of name prefixes',
      successDescription: 'Name prefixes were retrieved successfully',
    })
    .output(type(NamePrefixSchema).array()),
  getClassificationsNameTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/name-types',
      tags: ['Name Types'],
      summary: 'Retrieve a list of name types',
      successDescription: 'Name types were retrieved successfully',
    })
    .output(type(NameTypeSchema).array()),
  getClassificationsRegisteredIdentifierTypes: oc
    .route({
      method: 'GET',
      path: '/classifications/registered-identifier-types',
      tags: ['Registered Identifier Types'],
      summary: 'Retrieve a list of registered identifier types',
      successDescription: 'Registered identifier types were retrieved successfully',
    })
    .output(type(RegisteredIdentifierTypeSchema).array()),
  getClassificationsRoles: oc
    .route({
      method: 'GET',
      path: '/classifications/roles',
      tags: ['Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .output(type(RoleSchema).array()),
  getIndividuals: oc
    .route({
      method: 'GET',
      path: '/individuals',
      tags: ['Individuals'],
      summary: 'Retrieve a list of individuals',
      description: 'Retrieve a list of individuals\n',
      successDescription: 'A list of individuals was retrieved successfully',
    })
    .input(type({ 'dateOfBirth?': type('string'), 'placeOfBirth?': type('string') }))
    .output(type(IndividualSchema).array()),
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
    .input(type({ partyId: type('string') }))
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
      type({
        partyId: type('string'),
        'addresses?': type(IndividualAddressSchema).array(),
        dateOfBirth: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          "The individual's date of birth, for example, `1979-01-13` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
        ),
        'electronicAddresses?': type(ElectronicAddressSchema).array(),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'gender?': type("'Female' | 'Male' | 'Not Applicable' | 'Not Known'").describe(
          "The individual's gender.",
        ),
        'id?': PartyIdSchema.describe("The party's unique identifier."),
        'names?': type(IndividualNameSchema).array(),
        placeOfBirth: type('string').describe(
          "The individual's place of birth, for example, `Tamworth`.",
        ),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string') })),
  getIndividualsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/addresses',
      tags: ['Individuals Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(AddressSchema).array()),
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
      type({
        partyId: type('string'),
        'city?': type('string').describe('The city.'),
        'country?': type('string').describe('The country.'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'line1?': type('string').describe('The address line 1.'),
        'line2?': type('string').describe('The address line 2.'),
        'line3?': type('string').describe('The address line 3.'),
        'name?': type('string').describe('The address name.'),
        'postalCode?': type('string').describe('The postal code.'),
        'suburb?': type('string').describe('The suburb.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), addressId: type('string') }))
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
      type({
        partyId: type('string'),
        addressId: type('string'),
        'city?': type('string').describe('The city.'),
        'country?': type('string').describe('The country.'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'line1?': type('string').describe('The address line 1.'),
        'line2?': type('string').describe('The address line 2.'),
        'line3?': type('string').describe('The address line 3.'),
        'name?': type('string').describe('The address name.'),
        'postalCode?': type('string').describe('The postal code.'),
        'suburb?': type('string').describe('The suburb.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), addressId: type('string') })),
  getIndividualsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/business-names',
      tags: ['Individuals Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(BusinessNameSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'name?': type('string').describe('The business name.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') }))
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
      type({
        partyId: type('string'),
        productId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'name?': type('string').describe('The business name.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') })),
  getIndividualsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/electronic-addresses',
      tags: ['Individuals Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(ElectronicAddressSchema).array()),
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
      type({
        partyId: type('string'),
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
        'email?': type('string').describe(
          'The email address, for example, "robert.ferguson@ato.gov.au".',
        ),
        'extension?': type('string').describe('The extension number, for example, "4453".'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'number?': type('string').describe('The number, for example, "62164453".'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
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
    .input(type({ partyId: type('string'), addressId: type('string') }))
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
      type({
        partyId: type('string'),
        addressId: type('string'),
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
        'email?': type('string').describe(
          'The email address, for example, "robert.ferguson@ato.gov.au".',
        ),
        'extension?': type('string').describe('The extension number, for example, "4453".'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'number?': type('string').describe('The number, for example, "62164453".'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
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
    .input(type({ partyId: type('string'), addressId: type('string') })),
  getIndividualsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/licenses',
      tags: ['Individuals Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(LicenseSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
          'The license type.',
        ),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') }))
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
      type({
        partyId: type('string'),
        productId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
          'The license type.',
        ),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') })),
  getIndividualsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/individuals/{partyId}/roles',
      tags: ['Individuals Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(PartyRoleSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
        relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
        'relatedPartyRoleType?': type(
          "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
        ).describe("The related party's role type."),
        relationshipType: type(
          "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
        ).describe('The relationship type.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), roleId: type('string') }))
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
      type({
        partyId: type('string'),
        roleId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
        relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
        'relatedPartyRoleType?': type(
          "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
        ).describe("The related party's role type."),
        relationshipType: type(
          "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
        ).describe('The relationship type.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), roleId: type('string') })),
  getLicenses: oc
    .route({
      method: 'GET',
      path: '/licenses',
      tags: ['Licenses'],
      summary: 'Retrieve a list of licenses',
      description: 'Retrieve a list of licenses\n',
      successDescription: 'A list of licenses was retrieved successfully',
    })
    .output(type(LicenseSchema).array()),
  getOrganisations: oc
    .route({
      method: 'GET',
      path: '/organisations',
      tags: ['Organisations'],
      summary: 'Retrieve a list of organisations',
      description: 'Retrieve a list of organisations\n',
      successDescription: 'A list of organisations was retrieved successfully',
    })
    .input(type({ 'registeredIdentifier?': type('string'), 'identifier?': type('string') }))
    .output(type(OrganisationSchema).array()),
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
    .input(type({ partyId: type('string') }))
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
      type({
        partyId: type('string'),
        'addresses?': type(OrganisationAddressSchema).array(),
        'electronicAddresses?': type(ElectronicAddressSchema).array(),
        establishmentDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ).describe(
          "The organisation's establishment date, for example, `1928-03-03` (in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format).",
        ),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': PartyIdSchema.describe("The party's unique identifier."),
        legalEntityType: type("'Company' | 'Partnership' | 'Trust' | 'Joint Venture'").describe(
          "The organisation's legal entity type.",
        ),
        'names?': type(OrganisationNameSchema).array(),
        'registeredIdentifiers?': type(RegisteredIdentifierSchema).array(),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string') })),
  getOrganisationsPartyIdAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/addresses',
      tags: ['Organisations Addresses'],
      summary: 'Retrieve a list of addresses',
      successDescription: 'Addresses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(AddressSchema).array()),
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
      type({
        partyId: type('string'),
        'city?': type('string').describe('The city.'),
        'country?': type('string').describe('The country.'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'line1?': type('string').describe('The address line 1.'),
        'line2?': type('string').describe('The address line 2.'),
        'line3?': type('string').describe('The address line 3.'),
        'name?': type('string').describe('The address name.'),
        'postalCode?': type('string').describe('The postal code.'),
        'suburb?': type('string').describe('The suburb.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), addressId: type('string') }))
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
      type({
        partyId: type('string'),
        addressId: type('string'),
        'city?': type('string').describe('The city.'),
        'country?': type('string').describe('The country.'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'line1?': type('string').describe('The address line 1.'),
        'line2?': type('string').describe('The address line 2.'),
        'line3?': type('string').describe('The address line 3.'),
        'name?': type('string').describe('The address name.'),
        'postalCode?': type('string').describe('The postal code.'),
        'suburb?': type('string').describe('The suburb.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), addressId: type('string') })),
  getOrganisationsPartyIdBusinessNames: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/business-names',
      tags: ['Organisations Business Names'],
      summary: 'Retrieve a list of business names',
      successDescription: 'Business Names were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(BusinessNameSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'name?': type('string').describe('The business name.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') }))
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
      type({
        partyId: type('string'),
        productId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'name?': type('string').describe('The business name.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') })),
  getOrganisationsPartyIdElectronicAddresses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/electronic-addresses',
      tags: ['Organisations Electronic Addresses'],
      summary: 'Retrieve a list of electronic addresses',
      successDescription: 'Electronic addresses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(ElectronicAddressSchema).array()),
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
      type({
        partyId: type('string'),
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
        'email?': type('string').describe(
          'The email address, for example, "robert.ferguson@ato.gov.au".',
        ),
        'extension?': type('string').describe('The extension number, for example, "4453".'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'number?': type('string').describe('The number, for example, "62164453".'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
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
    .input(type({ partyId: type('string'), addressId: type('string') }))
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
      type({
        partyId: type('string'),
        addressId: type('string'),
        'areaCode?': type('string').describe('The area code, for example, "02".'),
        'countryPrefix?': type('string').describe('The country prefix, for example, "61".'),
        'electronicAddressType?': type(
          "'Email' | 'Fax' | 'Landline' | 'Mobile' | 'Website'",
        ).describe('The electronic address type.'),
        'email?': type('string').describe(
          'The email address, for example, "robert.ferguson@ato.gov.au".',
        ),
        'extension?': type('string').describe('The extension number, for example, "4453".'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': AddressIdSchema.describe("The resource's unique identifier."),
        'number?': type('string').describe('The number, for example, "62164453".'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'url?': type('string').describe('The website address, for example, "https://ato.gov.au".'),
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
    .input(type({ partyId: type('string'), addressId: type('string') })),
  getOrganisationsPartyIdLicenses: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/licenses',
      tags: ['Organisations Licenses'],
      summary: 'Retrieve a list of licenses',
      successDescription: 'Licenses were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(LicenseSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
          'The license type.',
        ),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') }))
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
      type({
        partyId: type('string'),
        productId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': ResourceIdSchema.describe("The resource's unique identifier."),
        'licenseType?': type("'Australian Financial Services License' | 'License 2B'").describe(
          'The license type.',
        ),
        'lifecycleState?': type(
          "'Approved' | 'Expired' | 'Issued' | 'Pending Approval' | 'Suspended'",
        ).describe("The business name's lifecycle state."),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), productId: type('string') })),
  getOrganisationsPartyIdRoles: oc
    .route({
      method: 'GET',
      path: '/organisations/{partyId}/roles',
      tags: ['Organisations Roles'],
      summary: 'Retrieve a list of roles',
      successDescription: 'Roles were retrieved successfully',
    })
    .input(type({ partyId: type('string') }))
    .output(type(PartyRoleSchema).array()),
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
      type({
        partyId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
        relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
        'relatedPartyRoleType?': type(
          "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
        ).describe("The related party's role type."),
        relationshipType: type(
          "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
        ).describe('The relationship type.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), roleId: type('string') }))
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
      type({
        partyId: type('string'),
        roleId: type('string'),
        'fromDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
        ),
        'id?': RoleIdSchema.describe("The resource's unique identifier."),
        'partyRoleType?': type(
          "'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'",
        ).describe("The party's role type."),
        relatedPartyId: PartyIdSchema.describe("The related party's unique identifier."),
        'relatedPartyRoleType?': type(
          "'Association' | 'Company' | 'Employer' | 'Organisation' | 'Partnership' | 'Trust'",
        ).describe("The related party's role type."),
        relationshipType: type(
          "'Directorship' | 'Employment' | 'Membership' | 'Partnership' | 'Trusteeship'",
        ).describe('The relationship type.'),
        'toDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time the resource became inactive in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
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
    .input(type({ partyId: type('string'), roleId: type('string') })),
}
