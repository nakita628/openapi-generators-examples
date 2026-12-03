import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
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
    z.object({
      updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional(),
      nameEquals: z.string().exactOptional(),
      emailEquals: z.string().exactOptional(),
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
  .input(z.object({ updatedSince: z.coerce.bigint().pipe(z.int64()).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonId = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}',
    tags: ['Clients'],
    summary: 'Returns person details.',
    description: 'Returns person details.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonIdContact = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}/contact',
    tags: ['Clients'],
    summary: 'Returns contact of a given person.',
    description: 'Returns contact of a given person.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersPersonsPersonIdCustomFields = os
  .route({
    method: 'GET',
    path: '/customers/persons/{personId}/customFields',
    tags: ['Clients'],
    summary: 'Returns custom fields of a given person.',
    description: 'Returns custom fields of a given person.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCustomersPersonsPersonIdCustomFields = os
  .route({
    method: 'PUT',
    path: '/customers/persons/{personId}/customFields',
    tags: ['Clients'],
    summary: 'Updates custom fields of a given person.',
    description: 'Updates custom fields of a given person.',
  })
  .input(z.object({ personId: z.coerce.bigint().pipe(z.int64()) }))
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
  .input(z.object({ priceListId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({ customerId: z.coerce.bigint().pipe(z.int64()), embed: z.string().exactOptional() }),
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      accountOnCustomerServer: z.string().exactOptional(),
      accounting: CustomerAccountingDTOSchema.exactOptional(),
      billingAddress: AddressDTOSchema.exactOptional(),
      branchId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      categoriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
      clientFirstProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
      clientFirstQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
      clientLastProjectDate: z.iso.datetime({ offset: true }).exactOptional(),
      clientLastQuoteDate: z.iso.datetime({ offset: true }).exactOptional(),
      clientNumberOfProjects: z.int32().exactOptional(),
      clientNumberOfQuotes: z.int32().exactOptional(),
      contact: ContactDTOSchema.exactOptional(),
      contractNumber: z.string().exactOptional(),
      correspondenceAddress: AddressDTOSchema.exactOptional(),
      customFields: z
        .object({
          customFields: z.array(CustomFieldDTOSchema).exactOptional(),
          empty: z.boolean().exactOptional(),
        })
        .exactOptional(),
      fullName: z.string().exactOptional(),
      id: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      idNumber: z.string().exactOptional(),
      industriesIds: z.object({ empty: z.boolean().exactOptional() }).exactOptional(),
      leadSourceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .exactOptional(),
      limitAccessToPeopleResponsible: z.boolean().exactOptional(),
      name: z.string().exactOptional(),
      notes: z.string().exactOptional(),
      persons: z.array(CustomerPersonDTOSchema).exactOptional(),
      responsiblePersons: CustomerResponsiblePersonsDTOSchema.exactOptional(),
      salesNotes: z.string().exactOptional(),
      status: z.enum(['ACTIVE', 'INACTIVE', 'POTENTIAL']).exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomersCustomerIdAddress = os
  .route({
    method: 'GET',
    path: '/customers/{customerId}/address',
    tags: ['Clients'],
    summary: 'Returns address of a given client.',
    description: 'Returns address of a given client.',
  })
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      addressLine1: z.string().meta({ description: 'first line of address' }).exactOptional(),
      addressLine2: z.string().meta({ description: 'second line of address' }).exactOptional(),
      city: z.string().meta({ description: 'city' }).exactOptional(),
      countryId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'country' })
        .exactOptional(),
      postalCode: z.string().meta({ description: 'postal code' }).exactOptional(),
      provinceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'province' })
        .exactOptional(),
      sameAsBillingAddress: z
        .boolean()
        .meta({ description: 'should billing address be used instead of this one' })
        .exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({ customerId: z.coerce.bigint().pipe(z.int64()), empty: z.boolean().exactOptional() }),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      emails: CustomerContactEmailsDTOSchema.exactOptional(),
      fax: z.string().meta({ description: 'fax number' }).exactOptional(),
      phones: z
        .array(z.string().meta({ description: "phones' numbers" }))
        .meta({ description: "phones' numbers" })
        .exactOptional(),
      sms: z
        .string()
        .meta({
          description: 'mobile phone for which SMS notifications will be sent (if configured)',
        })
        .exactOptional(),
      websites: z
        .array(z.string().meta({ description: 'websites' }))
        .meta({ description: 'websites' })
        .exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      addressLine1: z.string().meta({ description: 'first line of address' }).exactOptional(),
      addressLine2: z.string().meta({ description: 'second line of address' }).exactOptional(),
      city: z.string().meta({ description: 'city' }).exactOptional(),
      countryId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'country' })
        .exactOptional(),
      postalCode: z.string().meta({ description: 'postal code' }).exactOptional(),
      provinceId: z
        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
        .transform((val) => BigInt(val))
        .pipe(z.int64())
        .meta({ description: 'province' })
        .exactOptional(),
      sameAsBillingAddress: z
        .boolean()
        .meta({ description: 'should billing address be used instead of this one' })
        .exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      customFields: z.array(CustomFieldDTOSchema).exactOptional(),
      empty: z.boolean().exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()), customFieldKey: z.string() }))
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
    z.object({
      customerId: z.coerce.bigint().pipe(z.int64()),
      customFieldKey: z.string(),
      key: z.string().exactOptional(),
      name: z.string().exactOptional(),
      type: z
        .enum([
          'TEXT',
          'DATE',
          'DATE_AND_TIME',
          'NUMBER',
          'CHECKBOX',
          'SELECTION',
          'MULTI_SELECTION',
        ])
        .exactOptional(),
      value: z.object({}).exactOptional(),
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
  .input(z.object({ customerId: z.coerce.bigint().pipe(z.int64()) }))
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
    z.object({ customerId: z.coerce.bigint().pipe(z.int64()), empty: z.boolean().exactOptional() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
