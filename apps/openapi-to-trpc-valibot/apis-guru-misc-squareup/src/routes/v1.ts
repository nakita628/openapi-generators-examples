import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1MeEmployees: t.procedure
    .input(
      v.partial(
        v.object({
          order: v.string(),
          begin_updated_at: v.string(),
          end_updated_at: v.string(),
          begin_created_at: v.string(),
          end_created_at: v.string(),
          status: v.string(),
          external_id: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          batch_token: v.string(),
        }),
      ),
    )
    .output(v.array(V1EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeEmployees: t.procedure
    .input(V1EmployeeSchema)
    .output(V1EmployeeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeEmployeesEmployeeId: t.procedure
    .input(v.object({ employee_id: v.string() }))
    .output(V1EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeEmployeesEmployeeId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRoles: t.procedure
    .input(
      v.partial(
        v.object({
          order: v.string(),
          limit: v.pipe(v.number(), v.integer()),
          batch_token: v.string(),
        }),
      ),
    )
    .output(v.array(V1EmployeeRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeRoles: t.procedure
    .input(V1EmployeeRoleSchema)
    .output(V1EmployeeRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRolesRoleId: t.procedure
    .input(v.object({ role_id: v.string() }))
    .output(V1EmployeeRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrders: t.procedure
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrdersOrderId: t.procedure
    .input(v.object({ location_id: v.string(), order_id: v.string() }))
    .output(V1OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LocationIdOrdersOrderId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPayments: t.procedure
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        batch_token: v.optional(v.string()),
        include_partial: v.optional(v.boolean()),
      }),
    )
    .output(v.array(V1PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPaymentsPaymentId: t.procedure
    .input(v.object({ location_id: v.string(), payment_id: v.string() }))
    .output(V1PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdRefunds: t.procedure
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1RefundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LocationIdRefunds: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlements: t.procedure
    .input(
      v.object({
        location_id: v.string(),
        order: v.optional(v.string()),
        begin_time: v.optional(v.string()),
        end_time: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        status: v.optional(v.string()),
        batch_token: v.optional(v.string()),
      }),
    )
    .output(v.array(V1SettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlementsSettlementId: t.procedure
    .input(v.object({ location_id: v.string(), settlement_id: v.string() }))
    .output(V1SettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
