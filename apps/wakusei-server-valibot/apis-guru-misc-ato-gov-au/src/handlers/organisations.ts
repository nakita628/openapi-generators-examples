import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({ registeredIdentifier: v.optional(v.string()), identifier: v.optional(v.string()) }),
  )
  .output(v.array(OrganisationSchema))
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
  .input(v.object({ partyId: v.string() }))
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
  .input(v.object({ partyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/addresses',
    tags: ['Organisations Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(AddressSchema))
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
    v.object({
      partyId: v.string(),
      city: v.optional(
        v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
      ),
      country: v.optional(
        v.pipe(v.string(), v.description('The country.'), v.metadata({ examples: ['Australia'] })),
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
    v.object({
      partyId: v.string(),
      addressId: v.string(),
      city: v.optional(
        v.pipe(v.string(), v.description('The city.'), v.metadata({ examples: ['Canberra'] })),
      ),
      country: v.optional(
        v.pipe(v.string(), v.description('The country.'), v.metadata({ examples: ['Australia'] })),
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/business-names',
    tags: ['Organisations Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(BusinessNameSchema))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/electronic-addresses',
    tags: ['Organisations Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(ElectronicAddressSchema))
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/licenses',
    tags: ['Organisations Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(LicenseSchema))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getOrganisationsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/organisations/{partyId}/roles',
    tags: ['Organisations Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(PartyRoleSchema))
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
  .input(v.object({ partyId: v.string(), roleId: v.string() }))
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
  .input(v.object({ partyId: v.string(), roleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
