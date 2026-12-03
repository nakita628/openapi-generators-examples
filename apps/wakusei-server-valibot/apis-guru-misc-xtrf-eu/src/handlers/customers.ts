import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AddressDTOSchema,
  ContactDTOSchema,
  CustomFieldDTOSchema,
  CustomerAccountingDTOSchema,
  CustomerContactEmailsDTOSchema,
  CustomerDTOSchema,
  CustomerPersonDTOSchema,
  CustomerResponsiblePersonsDTOSchema,
} from '../components'

export const getCustomers = os
  .route({
    method: 'GET',
    path: '/customers',
    tags: ['Clients'],
    summary: 'Returns list of simple clients representations',
    description: 'Returns list of simple clients representations',
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomers = os
  .route({
    method: 'POST',
    path: '/customers',
    tags: ['Clients'],
    summary: 'Creates a new client.',
    description:
      'Creates a new client. All available fields are presented in PUT request.<p>\n  Required fields:\n  <ul>\n    <li>name</li>\n    <li>fullName</li>\n    <li>contact -> emails -> primary</li>\n  </ul>\n</p>\n',
    successStatus: 201,
  })
  .input(CustomerDTOSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersIds = os
  .route({
    method: 'GET',
    path: '/customers/ids',
    tags: ['Clients'],
    summary: "Returns clients' internal identifiers.",
    description: "Returns clients' internal identifiers.",
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      nameEquals: v.optional(v.string()),
      emailEquals: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersPersons = os
  .route({
    method: 'POST',
    path: '/customers/persons',
    tags: ['Clients'],
    summary: 'Creates a new person.',
    description:
      'Creates a new person. Required fields are presented in the example. Other fields (from PUT) may also be specified here.',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomersPersonsAccessToken = os
  .route({
    method: 'POST',
    path: '/customers/persons/accessToken',
    tags: ['Clients'],
    summary: 'Generates a single use sign-in token.',
    description:
      "Generates a single use sign-in token for the customer person found for given login or e-mail. Returns 'url' and 'token' which allows to sign-in to customer portal as this person. Token is valid for two minutes and can be used only once. To sign-in to customer portal you should post 'token' provided as the 'accessToken' form param to the 'url' using POST method.Detailed description is available in the Customer API <a href=\"/api-doc/customer-api/authentication\">authentication</a>.",
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsIds = os
  .route({
    method: 'GET',
    path: '/customers/persons/ids',
    tags: ['Clients'],
    summary: "Returns persons' internal identifiers.",
    description: "Returns persons' internal identifiers.",
  })
  .input(
    v.object({
      updatedSince: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonId = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}',
    tags: ['Clients'],
    summary: 'Returns person details.',
    description: 'Returns person details.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersPersonsPersonId = os
  .route({
    method: 'PUT',
    path: '/customers/persons/{personId}',
    tags: ['Clients'],
    summary: 'Updates an existing person.',
    description:
      'Only specified fields will be changed. One may not specify embeddable fields here - use separate API calls for updating them.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersPersonsPersonId = os
  .route({
    method: 'DELETE',
    path: '/customers/persons/{personId}',
    tags: ['Clients'],
    summary: 'Removes a person.',
    description: 'Removes a person.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonIdContact = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}/contact',
    tags: ['Clients'],
    summary: 'Returns contact of a given person.',
    description: 'Returns contact of a given person.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersPersonsPersonIdContact = os
  .route({
    method: 'PUT',
    path: '/customers/persons/{personId}/contact',
    tags: ['Clients'],
    summary: 'Updates contact of a given person.',
    description:
      'Updates contact of a given person. Sets that this person uses specific address and contact (not the one from customer).',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonIdCustomFields = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}/customFields',
    tags: ['Clients'],
    summary: 'Returns custom fields of a given person.',
    description: 'Returns custom fields of a given person.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersPersonsPersonIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/customers/persons/{personId}/customFields',
    tags: ['Clients'],
    summary: 'Updates custom fields of a given person.',
    description: 'Updates custom fields of a given person.',
  })
  .input(
    v.object({
      personId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersPriceListsPriceListId = os
  .route({
    method: 'DELETE',
    path: '/customers/priceLists/{priceListId}',
    tags: ['Clients'],
    summary: 'Removes a customer price list.',
    description: 'Removes a customer price list.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      priceListId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerId = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}',
    tags: ['Clients'],
    summary: 'Returns client details.',
    description: 'Returns client details.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      embed: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerId = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}',
    tags: ['Clients'],
    summary: 'Updates an existing client.',
    description:
      'Only specified fields will be changed (id is required). One may not specify embeddable fields here - use separate API calls for updating them.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      accountOnCustomerServer: v.optional(v.string()),
      accounting: v.optional(CustomerAccountingDTOSchema),
      billingAddress: v.optional(AddressDTOSchema),
      branchId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      categoriesIds: v.optional(v.partial(v.object({ empty: v.boolean() }))),
      clientFirstProjectDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      clientFirstQuoteDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      clientLastProjectDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      clientLastQuoteDate: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      clientNumberOfProjects: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      clientNumberOfQuotes: v.optional(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      ),
      contact: v.optional(ContactDTOSchema),
      contractNumber: v.optional(v.string()),
      correspondenceAddress: v.optional(AddressDTOSchema),
      customFields: v.optional(
        v.partial(v.object({ customFields: v.array(CustomFieldDTOSchema), empty: v.boolean() })),
      ),
      fullName: v.optional(v.string()),
      id: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      idNumber: v.optional(v.string()),
      industriesIds: v.optional(v.partial(v.object({ empty: v.boolean() }))),
      leadSourceId: v.optional(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      limitAccessToPeopleResponsible: v.optional(v.boolean()),
      name: v.optional(v.string()),
      notes: v.optional(v.string()),
      persons: v.optional(v.array(CustomerPersonDTOSchema)),
      responsiblePersons: v.optional(CustomerResponsiblePersonsDTOSchema),
      salesNotes: v.optional(v.string()),
      status: v.optional(v.picklist(['ACTIVE', 'INACTIVE', 'POTENTIAL'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomersCustomerId = os
  .route({
    method: 'DELETE',
    path: '/customers/{customerId}',
    tags: ['Clients'],
    summary: 'Removes a client.',
    description: 'Removes a client.',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdAddress = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/address',
    tags: ['Clients'],
    summary: 'Returns address of a given client.',
    description: 'Returns address of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdAddress = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/address',
    tags: ['Clients'],
    summary: 'Updates address of a given client.',
    description: 'Updates address of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      addressLine1: v.optional(v.pipe(v.string(), v.description('first line of address'))),
      addressLine2: v.optional(v.pipe(v.string(), v.description('second line of address'))),
      city: v.optional(v.pipe(v.string(), v.description('city'))),
      countryId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('country'),
        ),
      ),
      postalCode: v.optional(v.pipe(v.string(), v.description('postal code'))),
      provinceId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('province'),
        ),
      ),
      sameAsBillingAddress: v.optional(
        v.pipe(v.boolean(), v.description('should billing address be used instead of this one')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCategories = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/categories',
    tags: ['Clients'],
    summary: 'Returns categories of a given client.',
    description: 'Returns categories of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdCategories = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/categories',
    tags: ['Clients'],
    summary: 'Updates categories of a given client.',
    description: 'Updates categories of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      empty: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdContact = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/contact',
    tags: ['Clients'],
    summary: 'Returns contact of a given client.',
    description: 'Returns contact of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdContact = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/contact',
    tags: ['Clients'],
    summary: 'Updates contact of a given client.',
    description: 'Updates contact of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      emails: v.optional(CustomerContactEmailsDTOSchema),
      fax: v.optional(v.pipe(v.string(), v.description('fax number'))),
      phones: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.description("phones' numbers"))),
          v.description("phones' numbers"),
        ),
      ),
      sms: v.optional(
        v.pipe(
          v.string(),
          v.description('mobile phone for which SMS notifications will be sent (if configured)'),
        ),
      ),
      websites: v.optional(
        v.pipe(v.array(v.pipe(v.string(), v.description('websites'))), v.description('websites')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCorrespondenceAddress = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/correspondenceAddress',
    tags: ['Clients'],
    summary: 'Returns correspondence address of a given client.',
    description: 'Returns correspondence address of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdCorrespondenceAddress = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/correspondenceAddress',
    tags: ['Clients'],
    summary: 'Updates correspondence address of a given client.',
    description: 'Updates correspondence address of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      addressLine1: v.optional(v.pipe(v.string(), v.description('first line of address'))),
      addressLine2: v.optional(v.pipe(v.string(), v.description('second line of address'))),
      city: v.optional(v.pipe(v.string(), v.description('city'))),
      countryId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('country'),
        ),
      ),
      postalCode: v.optional(v.pipe(v.string(), v.description('postal code'))),
      provinceId: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('province'),
        ),
      ),
      sameAsBillingAddress: v.optional(
        v.pipe(v.boolean(), v.description('should billing address be used instead of this one')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCustomFields = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/customFields',
    tags: ['Clients'],
    summary: 'Returns custom fields of a given client.',
    description: 'Returns custom fields of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/customFields',
    tags: ['Clients'],
    summary: 'Updates custom fields of a given client.',
    description: 'Updates custom fields of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFields: v.optional(v.array(CustomFieldDTOSchema)),
      empty: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdCustomFieldsCustomFieldKey = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/customFields/{customFieldKey}',
    tags: ['Clients'],
    summary: 'Returns custom field of a given client.',
    description: 'Returns custom field of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFieldKey: v.string(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdCustomFieldsCustomFieldKey = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/customFields/{customFieldKey}',
    tags: ['Clients'],
    summary: 'Updates given custom field of a given client.',
    description: 'Updates given custom field of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      customFieldKey: v.string(),
      key: v.optional(v.string()),
      name: v.optional(v.string()),
      type: v.optional(
        v.picklist([
          'TEXT',
          'DATE',
          'DATE_AND_TIME',
          'NUMBER',
          'CHECKBOX',
          'SELECTION',
          'MULTI_SELECTION',
        ]),
      ),
      value: v.optional(v.object({})),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdIndustries = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/industries',
    tags: ['Clients'],
    summary: 'Returns industries of a given client.',
    description: 'Returns industries of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersCustomerIdIndustries = os
  .route({
    method: 'PUT',
    path: '/customers/{customerId}/industries',
    tags: ['Clients'],
    summary: 'Updates industries of a given client.',
    description: 'Updates industries of a given client.',
  })
  .input(
    v.object({
      customerId: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      empty: v.optional(v.boolean()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
