import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'registeredIdentifier?': type('string'), 'identifier?': type('string') }))
  .output(type(OrganisationSchema).array())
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
  .input(type({ partyId: type('string') }))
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
  .input(type({ partyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/addresses',
    tags: ['Organisations Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(AddressSchema).array())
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/business-names',
    tags: ['Organisations Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(BusinessNameSchema).array())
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
  .input(type({ partyId: type('string'), productId: type('string') }))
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
  .input(type({ partyId: type('string'), productId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/electronic-addresses',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(ElectronicAddressSchema).array())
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/licenses',
    tags: ['Organisations Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(LicenseSchema).array())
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
  .input(type({ partyId: type('string'), productId: type('string') }))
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
  .input(type({ partyId: type('string'), productId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/roles',
    tags: ['Organisations Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(PartyRoleSchema).array())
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
    type({
      partyId: type('string'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      ),
      'id?': RoleIdSchema.describe("The resource's unique identifier."),
      'partyRoleType?': type("'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'").describe(
        "The party's role type.",
      ),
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
  .input(type({ partyId: type('string'), roleId: type('string') }))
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
    type({
      partyId: type('string'),
      roleId: type('string'),
      'fromDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date and time the resource became active in the format defined by [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601).',
      ),
      'id?': RoleIdSchema.describe("The resource's unique identifier."),
      'partyRoleType?': type("'Director' | 'Employee' | 'Member' | 'Partner' | 'Trustee'").describe(
        "The party's role type.",
      ),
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
  .input(type({ partyId: type('string'), roleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
