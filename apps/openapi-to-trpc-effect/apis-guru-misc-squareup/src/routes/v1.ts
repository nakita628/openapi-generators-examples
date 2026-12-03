import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          begin_updated_at: Schema.optionalKey(Schema.String),
          end_updated_at: Schema.optionalKey(Schema.String),
          begin_created_at: Schema.optionalKey(Schema.String),
          end_created_at: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1EmployeeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeEmployees: t.procedure
    .input(Schema.toStandardSchemaV1(V1EmployeeSchema))
    .output(Schema.toStandardSchemaV1(V1EmployeeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeEmployeesEmployeeId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ employee_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(V1EmployeeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeEmployeesEmployeeId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          employee_id: Schema.String,
          authorized_location_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The IDs of the locations the employee is allowed to clock in at.',
            }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The time when the employee entity was created, in ISO 8601 format.',
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee's email address." }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An ID the merchant can set to associate the employee with an entity in another system.',
            }),
          ),
          first_name: Schema.String.annotate({ description: "The employee's first name." }),
          id: Schema.optionalKey(
            Schema.String.annotate({ description: "The employee's unique ID." }),
          ),
          last_name: Schema.String.annotate({ description: "The employee's last name." }),
          role_ids: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                "The ids of the employee's associated roles. Currently, you can specify only one or zero roles per employee.",
            }),
          ),
          status: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Whether the employee is ACTIVE or INACTIVE. Inactive employees cannot sign in to Square Register.Merchants update this field from the Square Dashboard.',
            }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time when the employee entity was most recently updated, in ISO 8601 format.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1EmployeeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRoles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1EmployeeRoleSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1MeRoles: t.procedure
    .input(Schema.toStandardSchemaV1(V1EmployeeRoleSchema))
    .output(Schema.toStandardSchemaV1(V1EmployeeRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRolesRoleId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ role_id: Schema.String })))
    .output(Schema.toStandardSchemaV1(V1EmployeeRoleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeRolesRoleId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          role_id: Schema.String,
          created_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time when the employee entity was created, in ISO 8601 format. Is set by Square when the Role is created.',
            }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: "The role's unique ID, Can only be set by Square.",
            }),
          ),
          is_owner: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If true, employees with this role have all permissions, regardless of the values indicated in permissions.',
            }),
          ),
          name: Schema.String.annotate({ description: "The role's merchant-defined name." }),
          permissions: Schema.Array(Schema.String).annotate({
            description: "The role's permissions.",
          }),
          updated_at: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The time when the employee entity was most recently updated, in ISO 8601 format. Is set by Square when the Role updated.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1EmployeeRoleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          order: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1OrderSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, order_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LocationIdOrdersOrderId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          order_id: Schema.String,
          action: Schema.String.annotate({
            description: 'The action to perform on the order (COMPLETE, CANCEL, or REFUND).',
          }),
          canceled_note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A merchant-specified note about the canceling of the order. Only valid if action is CANCEL.',
            }),
          ),
          completed_note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A merchant-specified note about the completion of the order. Only valid if action is COMPLETE.',
            }),
          ),
          refunded_note: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A merchant-specified note about the refunding of the order. Only valid if action is REFUND.',
            }),
          ),
          shipped_tracking_number: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The tracking number of the shipment associated with the order. Only valid if action is COMPLETE.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1OrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batch_token: Schema.optionalKey(Schema.String),
          include_partial: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1PaymentSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPaymentsPaymentId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, payment_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1RefundSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LocationIdRefunds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          payment_id: Schema.String.annotate({
            description:
              'The ID of the payment to refund. If you are creating a `PARTIAL`\nrefund for a split tender payment, instead provide the id of the\nparticular tender you want to refund.',
          }),
          reason: Schema.String.annotate({ description: 'The reason for the refund.' }),
          refunded_money: Schema.optionalKey(V1MoneySchema),
          request_idempotence_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An optional key to ensure idempotence if you issue the same PARTIAL refund request more than once.',
            }),
          ),
          type: Schema.String.annotate({ description: 'The type of refund (FULL or PARTIAL).' }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1RefundSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlements: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          location_id: Schema.String,
          order: Schema.optionalKey(Schema.String),
          begin_time: Schema.optionalKey(Schema.String),
          end_time: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          status: Schema.optionalKey(Schema.String),
          batch_token: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(V1SettlementSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlementsSettlementId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ location_id: Schema.String, settlement_id: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(V1SettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
