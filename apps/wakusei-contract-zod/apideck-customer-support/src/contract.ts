import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
      z.object({
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: BankAccountSchema.exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who created the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        id: z
          .string()
          .meta({
            description: 'A unique identifier for an object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        individual: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ examples: ['Some notes about this customer'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .enum(['active', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Customer status', examples: ['active'] })
          .exactOptional(),
        tax_number: z
          .string()
          .nullable()
          .meta({ examples: ['US123945459'] })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who last updated the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        fields: z.string().nullable().exactOptional(),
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
    .input(z.object({ id: z.string(), raw: z.stringbool().default(false).exactOptional() }))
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
      z.object({
        id: z.string(),
        raw: z.stringbool().default(false).exactOptional(),
        addresses: z.array(AddressSchema).exactOptional(),
        bank_accounts: BankAccountSchema.exactOptional(),
        company_name: CompanyNameSchema.exactOptional(),
        created_at: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date and time when the object was created.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        created_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who created the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
        currency: CurrencySchema.exactOptional(),
        emails: z.array(EmailSchema).exactOptional(),
        first_name: FirstNameSchema.exactOptional(),
        individual: z
          .boolean()
          .nullable()
          .meta({ examples: [true] })
          .exactOptional(),
        last_name: LastNameSchema.exactOptional(),
        notes: z
          .string()
          .nullable()
          .meta({ examples: ['Some notes about this customer'] })
          .exactOptional(),
        phone_numbers: z.array(PhoneNumberSchema).exactOptional(),
        status: z
          .enum(['active', 'archived', 'gdpr-erasure-request', 'unknown'])
          .nullable()
          .meta({ description: 'Customer status', examples: ['active'] })
          .exactOptional(),
        tax_number: z
          .string()
          .nullable()
          .meta({ examples: ['US123945459'] })
          .exactOptional(),
        updated_at: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'The date and time when the object was last updated.',
            examples: ['2020-09-30T07:43:32.000Z'],
            readOnly: true,
          })
          .exactOptional(),
        updated_by: z
          .string()
          .nullable()
          .meta({
            description: 'The user who last updated the object.',
            examples: ['12345'],
            readOnly: true,
          })
          .exactOptional(),
      }),
    )
    .output(UpdateCustomerSupportCustomerResponseSchema),
}
