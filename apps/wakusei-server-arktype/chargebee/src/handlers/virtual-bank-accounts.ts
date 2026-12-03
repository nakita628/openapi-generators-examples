import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ 'virtual-bank-account-id': type('string') }))
  .output(
    type({
      virtual_bank_account: VirtualBankAccountSchema.describe(
        'Resource object representing virtual_bank_account\n',
      ),
    }),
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
  .input(type({ 'virtual-bank-account-id': type('string') }))
  .output(
    type({
      virtual_bank_account: VirtualBankAccountSchema.describe(
        'Resource object representing virtual_bank_account\n',
      ),
    }),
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'offset?': type('string').narrow(
        (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
      ),
      'customer_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'is?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'is_not?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'starts_with?': type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          'in?': type('string').and(/^\[(.*)(,.*)*\]$/),
          'not_in?': type('string').and(/^\[(.*)(,.*)*\]$/),
        }),
      ),
      'updated_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
      'created_at?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'object' || data === null || Array.isArray(data)) return data
          const out = Object.entries(data).reduce<{ [k: string]: unknown }>((acc, [key, value]) => {
            const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
            return name === undefined ? acc : { ...acc, [name]: value }
          }, {})
          return Object.keys(out).length > 0 ? out : data
        },
        type({
          'after?': type('string').and(/^\d{10}$/),
          'before?': type('string').and(/^\d{10}$/),
          'on?': type('string').and(/^\d{10}$/),
          'between?': type('string').and(/^\[\d{10},\d{10}\]$/),
        }),
      ),
    }),
  )
  .output(
    type({
      list: type(
        type({
          virtual_bank_account: VirtualBankAccountSchema.describe(
            'Resource object representing virtual_bank_account',
          ),
        }),
      ).array(),
      'next_offset?': type('string')
        .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
        .describe(
          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
        ),
    }),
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
    type({
      virtual_bank_account: VirtualBankAccountSchema.describe(
        'Resource object representing virtual_bank_account\n',
      ),
      'customer?': CustomerSchema.describe('Resource object representing customer\n'),
    }),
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
  .input(type({ 'virtual-bank-account-id': type('string') }))
  .output(
    type({
      virtual_bank_account: VirtualBankAccountSchema.describe(
        'Resource object representing virtual_bank_account\n',
      ),
    }),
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
    type({
      virtual_bank_account: VirtualBankAccountSchema.describe(
        'Resource object representing virtual_bank_account\n',
      ),
      'customer?': CustomerSchema.describe('Resource object representing customer\n'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
