import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  V1EmployeeRoleSchema,
  V1EmployeeSchema,
  V1MoneySchema,
  V1OrderSchema,
  V1PaymentSchema,
  V1RefundSchema,
  V1SettlementSchema,
} from '../components'

export const getV1MeEmployees = os
  .route({
    method: 'GET',
    path: '/v1/me/employees',
    tags: ['V1Employees'],
    summary: 'ListEmployees',
    description: "Provides summary information for all of a business's employees.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      order: v.optional(v.string()),
      begin_updated_at: v.optional(v.string()),
      end_updated_at: v.optional(v.string()),
      begin_created_at: v.optional(v.string()),
      end_created_at: v.optional(v.string()),
      status: v.optional(v.string()),
      external_id: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batch_token: v.optional(v.string()),
    }),
  )
  .output(v.array(V1EmployeeSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MeEmployees = os
  .route({
    method: 'POST',
    path: '/v1/me/employees',
    tags: ['V1Employees'],
    summary: 'CreateEmployee',
    description:
      " Use the CreateEmployee endpoint to add an employee to a Square\naccount. Employees created with the Connect API have an initial status\nof `INACTIVE`. Inactive employees cannot sign in to Square Point of Sale\nuntil they are activated from the Square Dashboard. Employee status\ncannot be changed with the Connect API.\n\nEmployee entities cannot be deleted. To disable employee profiles,\nset the employee's status to <code>INACTIVE</code>",
    successDescription: 'Success',
  })
  .input(V1EmployeeSchema)
  .output(V1EmployeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MeEmployeesEmployeeId = os
  .route({
    method: 'GET',
    path: '/v1/me/employees/{employee_id}',
    tags: ['V1Employees'],
    summary: 'RetrieveEmployee',
    description: 'Provides the details for a single employee.',
    successDescription: 'Success',
  })
  .input(v.object({ employee_id: v.string() }))
  .output(V1EmployeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MeEmployeesEmployeeId = os
  .route({
    method: 'PUT',
    path: '/v1/me/employees/{employee_id}',
    tags: ['V1Employees'],
    summary: 'UpdateEmployee',
    successDescription: 'Success',
  })
  .input(
    v.object({
      employee_id: v.string(),
      authorized_location_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The IDs of the locations the employee is allowed to clock in at.'),
        ),
      ),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.description('The time when the employee entity was created, in ISO 8601 format.'),
        ),
      ),
      email: v.optional(v.pipe(v.string(), v.description("The employee's email address."))),
      external_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An ID the merchant can set to associate the employee with an entity in another system.',
          ),
        ),
      ),
      first_name: v.pipe(v.string(), v.description("The employee's first name.")),
      id: v.optional(v.pipe(v.string(), v.description("The employee's unique ID."))),
      last_name: v.pipe(v.string(), v.description("The employee's last name.")),
      role_ids: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            "The ids of the employee's associated roles. Currently, you can specify only one or zero roles per employee.",
          ),
        ),
      ),
      status: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Whether the employee is ACTIVE or INACTIVE. Inactive employees cannot sign in to Square Register.Merchants update this field from the Square Dashboard.',
          ),
        ),
      ),
      updated_at: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time when the employee entity was most recently updated, in ISO 8601 format.',
          ),
        ),
      ),
    }),
  )
  .output(V1EmployeeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MeRoles = os
  .route({
    method: 'GET',
    path: '/v1/me/roles',
    tags: ['V1Employees'],
    summary: 'ListEmployeeRoles',
    description: "Provides summary information for all of a business's employee roles.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      order: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batch_token: v.optional(v.string()),
    }),
  )
  .output(v.array(V1EmployeeRoleSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1MeRoles = os
  .route({
    method: 'POST',
    path: '/v1/me/roles',
    tags: ['V1Employees'],
    summary: 'CreateEmployeeRole',
    description:
      'Creates an employee role you can then assign to employees.\n\nSquare accounts can include any number of roles that can be assigned to\nemployees. These roles define the actions and permissions granted to an\nemployee with that role. For example, an employee with a "Shift Manager"\nrole might be able to issue refunds in Square Point of Sale, whereas an\nemployee with a "Clerk" role might not.\n\nRoles are assigned with the [V1UpdateEmployee](https://developer.squareup.com/reference/square_2021-08-18/v1-employees-api/update-employee-role)\nendpoint. An employee can have only one role at a time.\n\nIf an employee has no role, they have none of the permissions associated\nwith roles. All employees can accept payments with Square Point of Sale.',
    successDescription: 'Success',
  })
  .input(V1EmployeeRoleSchema)
  .output(V1EmployeeRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1MeRolesRoleId = os
  .route({
    method: 'GET',
    path: '/v1/me/roles/{role_id}',
    tags: ['V1Employees'],
    summary: 'RetrieveEmployeeRole',
    description: 'Provides the details for a single employee role.',
    successDescription: 'Success',
  })
  .input(v.object({ role_id: v.string() }))
  .output(V1EmployeeRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1MeRolesRoleId = os
  .route({
    method: 'PUT',
    path: '/v1/me/roles/{role_id}',
    tags: ['V1Employees'],
    summary: 'UpdateEmployeeRole',
    description: 'Modifies the details of an employee role.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      role_id: v.string(),
      created_at: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time when the employee entity was created, in ISO 8601 format. Is set by Square when the Role is created.',
          ),
        ),
      ),
      id: v.optional(
        v.pipe(v.string(), v.description("The role's unique ID, Can only be set by Square.")),
      ),
      is_owner: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'If true, employees with this role have all permissions, regardless of the values indicated in permissions.',
          ),
        ),
      ),
      name: v.pipe(v.string(), v.description("The role's merchant-defined name.")),
      permissions: v.pipe(v.array(v.string()), v.description("The role's permissions.")),
      updated_at: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The time when the employee entity was most recently updated, in ISO 8601 format. Is set by Square when the Role updated.',
          ),
        ),
      ),
    }),
  )
  .output(V1EmployeeRoleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdOrders = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/orders',
    tags: ['V1Transactions'],
    summary: 'ListOrders',
    description: "Provides summary information for a merchant's online store orders.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      order: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batch_token: v.optional(v.string()),
    }),
  )
  .output(v.array(V1OrderSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdOrdersOrderId = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/orders/{order_id}',
    tags: ['V1Transactions'],
    summary: 'RetrieveOrder',
    description:
      "Provides comprehensive information for a single online store order, including the order's history.",
    successDescription: 'Success',
  })
  .input(v.object({ location_id: v.string(), order_id: v.string() }))
  .output(V1OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1LocationIdOrdersOrderId = os
  .route({
    method: 'PUT',
    path: '/v1/{location_id}/orders/{order_id}',
    tags: ['V1Transactions'],
    summary: 'UpdateOrder',
    description:
      'Updates the details of an online store order. Every update you perform on an order corresponds to one of three actions:',
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      order_id: v.string(),
      action: v.pipe(
        v.string(),
        v.description('The action to perform on the order (COMPLETE, CANCEL, or REFUND).'),
      ),
      canceled_note: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A merchant-specified note about the canceling of the order. Only valid if action is CANCEL.',
          ),
        ),
      ),
      completed_note: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A merchant-specified note about the completion of the order. Only valid if action is COMPLETE.',
          ),
        ),
      ),
      refunded_note: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A merchant-specified note about the refunding of the order. Only valid if action is REFUND.',
          ),
        ),
      ),
      shipped_tracking_number: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The tracking number of the shipment associated with the order. Only valid if action is COMPLETE.',
          ),
        ),
      ),
    }),
  )
  .output(V1OrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdPayments = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/payments',
    tags: ['V1Transactions'],
    summary: 'ListPayments',
    description:
      'Provides summary information for all payments taken for a given\nSquare account during a date range. Date ranges cannot exceed 1 year in\nlength. See Date ranges for details of inclusive and exclusive dates.\n\n*Note**: Details for payments processed with Square Point of Sale while\nin offline mode may not be transmitted to Square for up to 72 hours.\nOffline payments have a `created_at` value that reflects the time the\npayment was originally processed, not the time it was subsequently\ntransmitted to Square. Consequently, the ListPayments endpoint might\nlist an offline payment chronologically between online payments that\nwere seen in a previous request.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      order: v.optional(v.string()),
      begin_time: v.optional(v.string()),
      end_time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batch_token: v.optional(v.string()),
      include_partial: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(V1PaymentSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdPaymentsPaymentId = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/payments/{payment_id}',
    tags: ['V1Transactions'],
    summary: 'RetrievePayment',
    description: 'Provides comprehensive information for a single payment.',
    successDescription: 'Success',
  })
  .input(v.object({ location_id: v.string(), payment_id: v.string() }))
  .output(V1PaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdRefunds = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/refunds',
    tags: ['V1Transactions'],
    summary: 'ListRefunds',
    description:
      "Provides the details for all refunds initiated by a merchant or any of the merchant's mobile staff during a date range. Date ranges cannot exceed one year in length.",
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      order: v.optional(v.string()),
      begin_time: v.optional(v.string()),
      end_time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      batch_token: v.optional(v.string()),
    }),
  )
  .output(v.array(V1RefundSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1LocationIdRefunds = os
  .route({
    method: 'POST',
    path: '/v1/{location_id}/refunds',
    tags: ['V1Transactions'],
    summary: 'CreateRefund',
    description:
      'Issues a refund for a previously processed payment. You must issue\na refund within 60 days of the associated payment.\n\nYou cannot issue a partial refund for a split tender payment. You must\ninstead issue a full or partial refund for a particular tender, by\nproviding the applicable tender id to the V1CreateRefund endpoint.\nIssuing a full refund for a split tender payment refunds all tenders\nassociated with the payment.\n\nIssuing a refund for a card payment is not reversible. For development\npurposes, you can create fake cash payments in Square Point of Sale and\nrefund them.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      payment_id: v.pipe(
        v.string(),
        v.description(
          'The ID of the payment to refund. If you are creating a `PARTIAL`\nrefund for a split tender payment, instead provide the id of the\nparticular tender you want to refund.',
        ),
      ),
      reason: v.pipe(v.string(), v.description('The reason for the refund.')),
      refunded_money: v.optional(V1MoneySchema),
      request_idempotence_key: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An optional key to ensure idempotence if you issue the same PARTIAL refund request more than once.',
          ),
        ),
      ),
      type: v.pipe(v.string(), v.description('The type of refund (FULL or PARTIAL).')),
    }),
  )
  .output(V1RefundSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdSettlements = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/settlements',
    tags: ['V1Transactions'],
    summary: 'ListSettlements',
    description:
      'Provides summary information for all deposits and withdrawals\ninitiated by Square to a linked bank account during a date range. Date\nranges cannot exceed one year in length.\n\n*Note**: the ListSettlements endpoint does not provide entry\ninformation.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      location_id: v.string(),
      order: v.optional(v.string()),
      begin_time: v.optional(v.string()),
      end_time: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      status: v.optional(v.string()),
      batch_token: v.optional(v.string()),
    }),
  )
  .output(v.array(V1SettlementSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1LocationIdSettlementsSettlementId = os
  .route({
    method: 'GET',
    path: '/v1/{location_id}/settlements/{settlement_id}',
    tags: ['V1Transactions'],
    summary: 'RetrieveSettlement',
    description:
      'Provides comprehensive information for a single settlement.\n\nThe returned `Settlement` objects include an `entries` field that lists\nthe transactions that contribute to the settlement total. Most\nsettlement entries correspond to a payment payout, but settlement\nentries are also generated for less common events, like refunds, manual\nadjustments, or chargeback holds.\n\nSquare initiates its regular deposits as indicated in the\n[Deposit Options with Square](https://squareup.com/help/us/en/article/3807)\nhelp article. Details for a regular deposit are usually not available\nfrom Connect API endpoints before 10 p.m. PST the same day.\n\nSquare does not know when an initiated settlement **completes**, only\nwhether it has failed. A completed settlement is typically reflected in\na bank account within 3 business days, but in exceptional cases it may\ntake longer.',
    successDescription: 'Success',
  })
  .input(v.object({ location_id: v.string(), settlement_id: v.string() }))
  .output(V1SettlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
