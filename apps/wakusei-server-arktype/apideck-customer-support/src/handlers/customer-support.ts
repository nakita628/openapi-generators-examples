import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AddressSchema,
  BankAccountSchema,
  CompanyNameSchema,
  CreateCustomerSupportCustomerResponseSchema,
  CurrencySchema,
  DeleteCustomerSupportCustomerResponseSchema,
  EmailSchema,
  FirstNameSchema,
  GetCustomerSupportCustomerResponseSchema,
  GetCustomerSupportCustomersResponseSchema,
  LastNameSchema,
  PhoneNumberSchema,
  UpdateCustomerSupportCustomerResponseSchema,
} from '../components'

export const getCustomerSupportCustomers = os
  .route({
    method: 'GET',
    path: '/customer-support/customers',
    tags: ['Customers'],
    summary: 'List Customer Support Customers',
    description: 'List Customer Support Customers',
    successDescription: 'CustomerSupportCustomers',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cursor?': type('string | null'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 200'),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCustomerSupportCustomersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCustomerSupportCustomers = os
  .route({
    method: 'POST',
    path: '/customer-support/customers',
    tags: ['Customers'],
    summary: 'Create Customer Support Customer',
    description: 'Create Customer Support Customer',
    successStatus: 201,
    successDescription: 'CustomerSupportCustomers',
  })
  .input(
    type({
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': BankAccountSchema,
      'company_name?': CompanyNameSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the object was created.'),
      'created_by?': type('string | null').describe('The user who created the object.'),
      'currency?': CurrencySchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      'id?': type('string').describe('A unique identifier for an object.'),
      'individual?': type('boolean | null'),
      'last_name?': LastNameSchema,
      'notes?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'status?': type("'active' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null").describe(
        'Customer status',
      ),
      'tax_number?': type('string | null'),
      'updated_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the object was last updated.'),
      'updated_by?': type('string | null').describe('The user who last updated the object.'),
    }),
  )
  .output(CreateCustomerSupportCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCustomerSupportCustomersId = os
  .route({
    method: 'GET',
    path: '/customer-support/customers/{id}',
    tags: ['Customers'],
    summary: 'Get Customer Support Customer',
    description: 'Get Customer Support Customer',
    successDescription: 'CustomerSupportCustomers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': type('string | null'),
    }),
  )
  .output(GetCustomerSupportCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCustomerSupportCustomersId = os
  .route({
    method: 'DELETE',
    path: '/customer-support/customers/{id}',
    tags: ['Customers'],
    summary: 'Delete Customer Support Customer',
    description: 'Delete Customer Support Customer',
    successDescription: 'CustomerSupportCustomers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(DeleteCustomerSupportCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCustomerSupportCustomersId = os
  .route({
    method: 'PATCH',
    path: '/customer-support/customers/{id}',
    tags: ['Customers'],
    summary: 'Update Customer Support Customer',
    description: 'Update Customer Support Customer',
    successDescription: 'CustomerSupportCustomers',
  })
  .input(
    type({
      id: type('string'),
      'raw?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'addresses?': type(AddressSchema).array(),
      'bank_accounts?': BankAccountSchema,
      'company_name?': CompanyNameSchema,
      'created_at?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date and time when the object was created.'),
      'created_by?': type('string | null').describe('The user who created the object.'),
      'currency?': CurrencySchema,
      'emails?': type(EmailSchema).array(),
      'first_name?': FirstNameSchema,
      'individual?': type('boolean | null'),
      'last_name?': LastNameSchema,
      'notes?': type('string | null'),
      'phone_numbers?': type(PhoneNumberSchema).array(),
      'status?': type("'active' | 'archived' | 'gdpr-erasure-request' | 'unknown' | null").describe(
        'Customer status',
      ),
      'tax_number?': type('string | null'),
      'updated_at?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('The date and time when the object was last updated.'),
      'updated_by?': type('string | null').describe('The user who last updated the object.'),
    }),
  )
  .output(UpdateCustomerSupportCustomerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
