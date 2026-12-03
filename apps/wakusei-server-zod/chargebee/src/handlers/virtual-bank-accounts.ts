import { os } from '@orpc/server'
import * as z from 'zod'
import { CustomerSchema, VirtualBankAccountSchema } from '../components'

export const postVirtualBankAccountsVirtualBankAccountIdDeleteLocal = os
  .route({
    method: 'POST',
    path: '/virtual_bank_accounts/{virtual-bank-account-id}/delete_local',
    tags: ['virtual_bank_accounts'],
    summary: 'Local delete a virtual bank account',
    description:
      'Deletes virtual bank accounts from Chargebee. Payment method in the payment gateway, and Auto Collection settings in Chargebee are not affected.\n',
  })
  .input(z.object({ 'virtual-bank-account-id': z.string() }))
  .output(
    z
      .object({
        virtual_bank_account: VirtualBankAccountSchema.meta({
          description: 'Resource object representing virtual_bank_account\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualBankAccountsVirtualBankAccountIdDelete = os
  .route({
    method: 'POST',
    path: '/virtual_bank_accounts/{virtual-bank-account-id}/delete',
    tags: ['virtual_bank_accounts'],
    summary: 'Delete a virtual bank account',
    description:
      'Deletes a virtual bank account. If there is no virtual bank account present in the gateway for the customer, this API will return successfully without throwing an error.\n',
  })
  .input(z.object({ 'virtual-bank-account-id': z.string() }))
  .output(
    z
      .object({
        virtual_bank_account: VirtualBankAccountSchema.meta({
          description: 'Resource object representing virtual_bank_account\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualBankAccounts = os
  .route({
    method: 'GET',
    path: '/virtual_bank_accounts',
    tags: ['virtual_bank_accounts'],
    summary: 'List virtual bank accounts',
    description: 'Lists all the virtual bank accounts.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      customer_id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['3bdjnDnsdQn'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1435054328'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                virtual_bank_account: VirtualBankAccountSchema.meta({
                  description: 'Resource object representing virtual_bank_account',
                }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualBankAccounts = os
  .route({
    method: 'POST',
    path: '/virtual_bank_accounts',
    tags: ['virtual_bank_accounts'],
    summary: 'Create a virtual bank account',
    description:
      "Creates a virtual bank account for a customer. Email address is mandatory for virtual bank account creation. All notifications related to this virtual bank account will be sent to the email address you specify.  \nCustomer's email and virtual bank accounts will always be in sync.\n",
  })
  .output(
    z
      .object({
        virtual_bank_account: VirtualBankAccountSchema.meta({
          description: 'Resource object representing virtual_bank_account\n',
        }),
        customer: CustomerSchema.meta({
          description: 'Resource object representing customer\n',
        }).exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVirtualBankAccountsVirtualBankAccountId = os
  .route({
    method: 'GET',
    path: '/virtual_bank_accounts/{virtual-bank-account-id}',
    tags: ['virtual_bank_accounts'],
    summary: 'Retrieve a virtual bank account',
    description: 'Retrieves the virtual bank account identified by the unique identifier.\n',
  })
  .input(z.object({ 'virtual-bank-account-id': z.string() }))
  .output(
    z
      .object({
        virtual_bank_account: VirtualBankAccountSchema.meta({
          description: 'Resource object representing virtual_bank_account\n',
        }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVirtualBankAccountsCreateUsingPermanentToken = os
  .route({
    method: 'POST',
    path: '/virtual_bank_accounts/create_using_permanent_token',
    tags: ['virtual_bank_accounts'],
    summary: 'Create a virtual bank account using permanent token',
    description:
      'Creates a virtual bank account (VBA) for a [customer](/docs/api/customers) using a [permanent token](https://www.chargebee.com/docs/payments/2.0/payment-gateways-and-configuration/stripe-automated-bank-transfer#supported-token-formats) obtained from a payment gateway.\n\nUse this operation when you have already created a payment source at the gateway and obtained a permanent token (reference ID) for it.  \n\n### Prerequisites \\& Constraints\n\n* The customer must not already have an active VBA for the same [`scheme`](/docs/api/virtual_bank_accounts#scheme). For example, if the customer already has a VBA with `scheme` set to `us_automated_bank_transfer`, you cannot create another VBA with the same scheme.  \n\n### Impacts\n\n**Virtual bank account**  \n* A new virtual bank account resource is created and associated with the customer. The virtual bank account includes details such as bank account number, routing number (or IBAN), bank name, and other payment instructions retrieved from the gateway using the provided reference ID.\n* The [email address](/docs/api/virtual_bank_accounts#email) for the VBA is set at the gateway from the [`customer.email`](/docs/api/customers#email) attribute. Later, if the email address is updated for the customer, the email address for the VBA is also updated.  \n\n### Implementation Notes\n\n* Check if the customer already has a virtual bank account for the same scheme by calling the [List virtual bank accounts API](/docs/api/virtual_bank_accounts/list-virtual-bank-accounts) with the [customer ID](/docs/api/customers/list-customers#list_customers_id) filter. If a virtual bank account exists for the same scheme, the API returns a `payment_method_already_exists` error.\n\n* Validate that the required currency for the scheme is enabled. Use the [List currencies API](/docs/api/currencies/list-currencies) to check if the currency is enabled.\n\n',
  })
  .output(
    z
      .object({
        virtual_bank_account: VirtualBankAccountSchema.meta({
          description: 'Resource object representing virtual_bank_account\n',
        }),
        customer: CustomerSchema.meta({
          description: 'Resource object representing customer\n',
        }).exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
