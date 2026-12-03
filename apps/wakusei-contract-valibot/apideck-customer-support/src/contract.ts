import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
} from './components'

export const contract = {
  getCustomerSupportCustomers: oc
    .route({
      method: 'GET',
      path: '/customer-support/customers',
      tags: ['Customers'],
      summary: 'List Customer Support Customers',
      description: 'List Customer Support Customers',
      successDescription: 'CustomerSupportCustomers',
    })
    .input(
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        cursor: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
                v.maxValue(200),
              ),
              '20',
            ),
            v.metadata({ default: 20 }),
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCustomerSupportCustomersResponseSchema),
  postCustomerSupportCustomers: oc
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
      v.object({
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(BankAccountSchema),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who created the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for an object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        individual: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        last_name: v.optional(LastNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Some notes about this customer'] }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'archived', 'gdpr-erasure-request', 'unknown'])),
            v.description('Customer status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        tax_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['US123945459'] })),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who last updated the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(CreateCustomerSupportCustomerResponseSchema),
  getCustomerSupportCustomersId: oc
    .route({
      method: 'GET',
      path: '/customer-support/customers/{id}',
      tags: ['Customers'],
      summary: 'Get Customer Support Customer',
      description: 'Get Customer Support Customer',
      successDescription: 'CustomerSupportCustomers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        fields: v.optional(v.nullable(v.string())),
      }),
    )
    .output(GetCustomerSupportCustomerResponseSchema),
  deleteCustomerSupportCustomersId: oc
    .route({
      method: 'DELETE',
      path: '/customer-support/customers/{id}',
      tags: ['Customers'],
      summary: 'Delete Customer Support Customer',
      description: 'Delete Customer Support Customer',
      successDescription: 'CustomerSupportCustomers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
      }),
    )
    .output(DeleteCustomerSupportCustomerResponseSchema),
  patchCustomerSupportCustomersId: oc
    .route({
      method: 'PATCH',
      path: '/customer-support/customers/{id}',
      tags: ['Customers'],
      summary: 'Update Customer Support Customer',
      description: 'Update Customer Support Customer',
      successDescription: 'CustomerSupportCustomers',
    })
    .input(
      v.object({
        id: v.string(),
        raw: v.optional(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            'false',
          ),
        ),
        addresses: v.optional(v.array(AddressSchema)),
        bank_accounts: v.optional(BankAccountSchema),
        company_name: v.optional(CompanyNameSchema),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date and time when the object was created.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        created_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who created the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
        currency: v.optional(CurrencySchema),
        emails: v.optional(v.array(EmailSchema)),
        first_name: v.optional(FirstNameSchema),
        individual: v.optional(v.pipe(v.nullable(v.boolean()), v.metadata({ examples: [true] }))),
        last_name: v.optional(LastNameSchema),
        notes: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['Some notes about this customer'] }),
          ),
        ),
        phone_numbers: v.optional(v.array(PhoneNumberSchema)),
        status: v.optional(
          v.pipe(
            v.nullable(v.picklist(['active', 'archived', 'gdpr-erasure-request', 'unknown'])),
            v.description('Customer status'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        tax_number: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ examples: ['US123945459'] })),
        ),
        updated_at: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('The date and time when the object was last updated.'),
            v.metadata({ examples: ['2020-09-30T07:43:32.000Z'], readOnly: true }),
          ),
        ),
        updated_by: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The user who last updated the object.'),
            v.metadata({ examples: ['12345'], readOnly: true }),
          ),
        ),
      }),
    )
    .output(UpdateCustomerSupportCustomerResponseSchema),
}
