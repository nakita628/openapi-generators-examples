import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'dateOfBirth?': type('string'), 'placeOfBirth?': type('string') }))
  .output(type(IndividualSchema).array())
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
  .input(type({ partyId: type('string') }))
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
  .input(type({ partyId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(AddressSchema).array())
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

export const getIndividualsPartyIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses/{addressId}',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieve an address\n',
    successDescription: 'Address was retrieved successfully',
  })
  .input(type({ partyId: type('string'), addressId: type('string') }))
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(BusinessNameSchema).array())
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

export const getIndividualsPartyIdBusinessNamesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names/{productId}',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a business name',
    description: 'Retrieve a business name\n',
    successDescription: 'Business Name was retrieved successfully',
  })
  .input(type({ partyId: type('string'), productId: type('string') }))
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
  .input(type({ partyId: type('string'), productId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(ElectronicAddressSchema).array())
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

export const getIndividualsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses/{addressId}',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve an electronic address',
    description: 'Retrieve an electronic address\n',
    successDescription: 'Electronic Address was retrieved successfully',
  })
  .input(type({ partyId: type('string'), addressId: type('string') }))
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
  .input(type({ partyId: type('string'), addressId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(LicenseSchema).array())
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

export const getIndividualsPartyIdLicensesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses/{productId}',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a license',
    description: 'Retrieve a license\n',
    successDescription: 'License was retrieved successfully',
  })
  .input(type({ partyId: type('string'), productId: type('string') }))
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
  .input(type({ partyId: type('string'), productId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(type({ partyId: type('string') }))
  .output(type(PartyRoleSchema).array())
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

export const getIndividualsPartyIdRolesRoleId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles/{roleId}',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a role',
    description: 'Retrieve a role\n',
    successDescription: 'Role was retrieved successfully',
  })
  .input(type({ partyId: type('string'), roleId: type('string') }))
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
  .input(type({ partyId: type('string'), roleId: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
