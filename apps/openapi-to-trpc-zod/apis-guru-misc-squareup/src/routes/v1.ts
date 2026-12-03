import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1MeEmployees: t.procedure
    .input(
      z.object({
        order: z.string().exactOptional(),
        begin_updated_at: z.string().exactOptional(),
        end_updated_at: z.string().exactOptional(),
        begin_created_at: z.string().exactOptional(),
        end_created_at: z.string().exactOptional(),
        status: z.string().exactOptional(),
        external_id: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(V1EmployeeSchema))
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
    .input(z.object({ employee_id: z.string() }))
    .output(V1EmployeeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeEmployeesEmployeeId: t.procedure
    .input(
      z.object({
        employee_id: z.string(),
        authorized_location_ids: z
          .array(z.string())
          .meta({ description: 'The IDs of the locations the employee is allowed to clock in at.' })
          .exactOptional(),
        created_at: z
          .string()
          .meta({
            description: 'The time when the employee entity was created, in ISO 8601 format.',
          })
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1MeRoles: t.procedure
    .input(
      z.object({
        order: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(V1EmployeeRoleSchema))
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
    .input(z.object({ role_id: z.string() }))
    .output(V1EmployeeRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1MeRolesRoleId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrders: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        order: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(V1OrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdOrdersOrderId: t.procedure
    .input(z.object({ location_id: z.string(), order_id: z.string() }))
    .output(V1OrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1LocationIdOrdersOrderId: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        order_id: z.string(),
        action: z
          .string()
          .meta({
            description: 'The action to perform on the order (COMPLETE, CANCEL, or REFUND).',
          }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPayments: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        batch_token: z.string().exactOptional(),
        include_partial: z.boolean().exactOptional(),
      }),
    )
    .output(z.array(V1PaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdPaymentsPaymentId: t.procedure
    .input(z.object({ location_id: z.string(), payment_id: z.string() }))
    .output(V1PaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdRefunds: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(V1RefundSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1LocationIdRefunds: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlements: t.procedure
    .input(
      z.object({
        location_id: z.string(),
        order: z.string().exactOptional(),
        begin_time: z.string().exactOptional(),
        end_time: z.string().exactOptional(),
        limit: z.int().exactOptional(),
        status: z.string().exactOptional(),
        batch_token: z.string().exactOptional(),
      }),
    )
    .output(z.array(V1SettlementSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1LocationIdSettlementsSettlementId: t.procedure
    .input(z.object({ location_id: z.string(), settlement_id: z.string() }))
    .output(V1SettlementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
