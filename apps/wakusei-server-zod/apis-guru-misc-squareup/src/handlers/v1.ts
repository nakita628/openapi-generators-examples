import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      order: z.string().exactOptional(),
      begin_updated_at: z.string().exactOptional(),
      end_updated_at: z.string().exactOptional(),
      begin_created_at: z.string().exactOptional(),
      end_created_at: z.string().exactOptional(),
      status: z.string().exactOptional(),
      external_id: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      batch_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(V1EmployeeSchema))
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
  .input(z.object({ employee_id: z.string() }))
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
    z.object({
      employee_id: z.string(),
      authorized_location_ids: z
        .array(z.string())
        .meta({ description: 'The IDs of the locations the employee is allowed to clock in at.' })
        .exactOptional(),
      created_at: z
        .string()
        .meta({ description: 'The time when the employee entity was created, in ISO 8601 format.' })
        .exactOptional(),
      email: z.string().meta({ description: "The employee's email address." }).exactOptional(),
      external_id: z
        .string()
        .meta({
          description:
            'An ID the merchant can set to associate the employee with an entity in another system.',
        })
        .exactOptional(),
      first_name: z.string().meta({ description: "The employee's first name." }),
      id: z.string().meta({ description: "The employee's unique ID." }).exactOptional(),
      last_name: z.string().meta({ description: "The employee's last name." }),
      role_ids: z
        .array(z.string())
        .meta({
          description:
            "The ids of the employee's associated roles. Currently, you can specify only one or zero roles per employee.",
        })
        .exactOptional(),
      status: z
        .string()
        .meta({
          description:
            'Whether the employee is ACTIVE or INACTIVE. Inactive employees cannot sign in to Square Register.Merchants update this field from the Square Dashboard.',
        })
        .exactOptional(),
      updated_at: z
        .string()
        .meta({
          description:
            'The time when the employee entity was most recently updated, in ISO 8601 format.',
        })
        .exactOptional(),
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
    z.object({
      order: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      batch_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(V1EmployeeRoleSchema))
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
  .input(z.object({ role_id: z.string() }))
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
    z.object({
      role_id: z.string(),
      created_at: z
        .string()
        .meta({
          description:
            'The time when the employee entity was created, in ISO 8601 format. Is set by Square when the Role is created.',
        })
        .exactOptional(),
      id: z
        .string()
        .meta({ description: "The role's unique ID, Can only be set by Square." })
        .exactOptional(),
      is_owner: z
        .boolean()
        .meta({
          description:
            'If true, employees with this role have all permissions, regardless of the values indicated in permissions.',
        })
        .exactOptional(),
      name: z.string().meta({ description: "The role's merchant-defined name." }),
      permissions: z.array(z.string()).meta({ description: "The role's permissions." }),
      updated_at: z
        .string()
        .meta({
          description:
            'The time when the employee entity was most recently updated, in ISO 8601 format. Is set by Square when the Role updated.',
        })
        .exactOptional(),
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
    z.object({
      location_id: z.string(),
      order: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      batch_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(V1OrderSchema))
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
  .input(z.object({ location_id: z.string(), order_id: z.string() }))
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
    z.object({
      location_id: z.string(),
      order_id: z.string(),
      action: z
        .string()
        .meta({ description: 'The action to perform on the order (COMPLETE, CANCEL, or REFUND).' }),
      canceled_note: z
        .string()
        .meta({
          description:
            'A merchant-specified note about the canceling of the order. Only valid if action is CANCEL.',
        })
        .exactOptional(),
      completed_note: z
        .string()
        .meta({
          description:
            'A merchant-specified note about the completion of the order. Only valid if action is COMPLETE.',
        })
        .exactOptional(),
      refunded_note: z
        .string()
        .meta({
          description:
            'A merchant-specified note about the refunding of the order. Only valid if action is REFUND.',
        })
        .exactOptional(),
      shipped_tracking_number: z
        .string()
        .meta({
          description:
            'The tracking number of the shipment associated with the order. Only valid if action is COMPLETE.',
        })
        .exactOptional(),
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
    z.object({
      location_id: z.string(),
      order: z.string().exactOptional(),
      begin_time: z.string().exactOptional(),
      end_time: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      batch_token: z.string().exactOptional(),
      include_partial: z.stringbool().exactOptional(),
    }),
  )
  .output(z.array(V1PaymentSchema))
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
  .input(z.object({ location_id: z.string(), payment_id: z.string() }))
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
    z.object({
      location_id: z.string(),
      order: z.string().exactOptional(),
      begin_time: z.string().exactOptional(),
      end_time: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      batch_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(V1RefundSchema))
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
    z.object({
      location_id: z.string(),
      payment_id: z
        .string()
        .meta({
          description:
            'The ID of the payment to refund. If you are creating a `PARTIAL`\nrefund for a split tender payment, instead provide the id of the\nparticular tender you want to refund.',
        }),
      reason: z.string().meta({ description: 'The reason for the refund.' }),
      refunded_money: V1MoneySchema.exactOptional(),
      request_idempotence_key: z
        .string()
        .meta({
          description:
            'An optional key to ensure idempotence if you issue the same PARTIAL refund request more than once.',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'The type of refund (FULL or PARTIAL).' }),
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
    z.object({
      location_id: z.string(),
      order: z.string().exactOptional(),
      begin_time: z.string().exactOptional(),
      end_time: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      status: z.string().exactOptional(),
      batch_token: z.string().exactOptional(),
    }),
  )
  .output(z.array(V1SettlementSchema))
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
  .input(z.object({ location_id: z.string(), settlement_id: z.string() }))
  .output(V1SettlementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
