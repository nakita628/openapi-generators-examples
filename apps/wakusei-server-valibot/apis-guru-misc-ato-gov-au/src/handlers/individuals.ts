import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ dateOfBirth: v.optional(v.string()), placeOfBirth: v.optional(v.string()) }))
  .output(v.array(IndividualSchema))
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
  .input(v.object({ partyId: v.string() }))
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
  .input(v.object({ partyId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve a list of addresses',
    successDescription: 'Addresses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(AddressSchema))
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

export const getIndividualsPartyIdAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/addresses/{addressId}',
    tags: ['Individuals Addresses'],
    summary: 'Retrieve an address',
    description: 'Retrieve an address\n',
    successDescription: 'Address was retrieved successfully',
  })
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdBusinessNames = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a list of business names',
    successDescription: 'Business Names were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(BusinessNameSchema))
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

export const getIndividualsPartyIdBusinessNamesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/business-names/{productId}',
    tags: ['Individuals Business Names'],
    summary: 'Retrieve a business name',
    description: 'Retrieve a business name\n',
    successDescription: 'Business Name was retrieved successfully',
  })
  .input(v.object({ partyId: v.string(), productId: v.string() }))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdElectronicAddresses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve a list of electronic addresses',
    successDescription: 'Electronic addresses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(ElectronicAddressSchema))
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

export const getIndividualsPartyIdElectronicAddressesAddressId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/electronic-addresses/{addressId}',
    tags: ['Individuals Electronic Addresses'],
    summary: 'Retrieve an electronic address',
    description: 'Retrieve an electronic address\n',
    successDescription: 'Electronic Address was retrieved successfully',
  })
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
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
  .input(v.object({ partyId: v.string(), addressId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdLicenses = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a list of licenses',
    successDescription: 'Licenses were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(LicenseSchema))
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

export const getIndividualsPartyIdLicensesProductId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/licenses/{productId}',
    tags: ['Individuals Licenses'],
    summary: 'Retrieve a license',
    description: 'Retrieve a license\n',
    successDescription: 'License was retrieved successfully',
  })
  .input(v.object({ partyId: v.string(), productId: v.string() }))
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
  .input(v.object({ partyId: v.string(), productId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getIndividualsPartyIdRoles = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a list of roles',
    successDescription: 'Roles were retrieved successfully',
  })
  .input(v.object({ partyId: v.string() }))
  .output(v.array(PartyRoleSchema))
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

export const getIndividualsPartyIdRolesRoleId = os
  .route({
    method: 'GET',
    path: '/individuals/{partyId}/roles/{roleId}',
    tags: ['Individuals Roles'],
    summary: 'Retrieve a role',
    description: 'Retrieve a role\n',
    successDescription: 'Role was retrieved successfully',
  })
  .input(v.object({ partyId: v.string(), roleId: v.string() }))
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
  .input(v.object({ partyId: v.string(), roleId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
