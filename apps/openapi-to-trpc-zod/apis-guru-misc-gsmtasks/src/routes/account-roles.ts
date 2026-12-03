import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AccountRoleActivationSchema,
  AccountRoleSchema,
  AccountRoleStateEnumSchema,
  AccountRoleTokenSchema,
  NestedAddressSchema,
  PaginatedAccountRoleListSchema,
  VehicleProfileEnumSchema,
} from '../components'

const t = initTRPC.create()

export const accountRolesRouter = t.router({
  getAccountRoles: t.procedure
    .input(
      z.object({
        account: z.string().exactOptional(),
        activated_at__date: z.iso.date().exactOptional(),
        activated_at__date_or_isnull: z.iso.date().exactOptional(),
        activated_at__gt: z.string().exactOptional(),
        activated_at__gt_or_isnull: z.string().exactOptional(),
        activated_at__gte: z.string().exactOptional(),
        activated_at__gte_or_isnull: z.string().exactOptional(),
        activated_at__lt: z.string().exactOptional(),
        activated_at__lt_or_isnull: z.string().exactOptional(),
        activated_at__lte: z.string().exactOptional(),
        activated_at__lte_or_isnull: z.string().exactOptional(),
        created_at__date: z.iso.date().exactOptional(),
        created_at__date_or_isnull: z.iso.date().exactOptional(),
        created_at__gt: z.string().exactOptional(),
        created_at__gt_or_isnull: z.string().exactOptional(),
        created_at__gte: z.string().exactOptional(),
        created_at__gte_or_isnull: z.string().exactOptional(),
        created_at__lt: z.string().exactOptional(),
        created_at__lt_or_isnull: z.string().exactOptional(),
        created_at__lte: z.string().exactOptional(),
        created_at__lte_or_isnull: z.string().exactOptional(),
        cursor: z.int().exactOptional(),
        deleted_at__date: z.iso.date().exactOptional(),
        deleted_at__date_or_isnull: z.iso.date().exactOptional(),
        deleted_at__gt: z.string().exactOptional(),
        deleted_at__gt_or_isnull: z.string().exactOptional(),
        deleted_at__gte: z.string().exactOptional(),
        deleted_at__gte_or_isnull: z.string().exactOptional(),
        deleted_at__lt: z.string().exactOptional(),
        deleted_at__lt_or_isnull: z.string().exactOptional(),
        deleted_at__lte: z.string().exactOptional(),
        deleted_at__lte_or_isnull: z.string().exactOptional(),
        display_name: z.string().exactOptional(),
        format: z.enum(['json', 'xml']).exactOptional(),
        is_active: z.boolean().exactOptional(),
        is_integration: z.string().exactOptional(),
        is_manager: z.string().exactOptional(),
        is_worker: z.string().exactOptional(),
        ordering: z.string().exactOptional(),
        page_size: z.int().exactOptional(),
        search: z.string().exactOptional(),
        state: z.enum(['inactive', 'active', 'deleted']).exactOptional(),
        state__in: z.string().exactOptional(),
        state__in_or_isnull: z.string().exactOptional(),
        state__not_in: z.string().exactOptional(),
        state__not_in_or_isnull: z.string().exactOptional(),
        updated_at__date: z.iso.date().exactOptional(),
        updated_at__date_or_isnull: z.iso.date().exactOptional(),
        updated_at__gt: z.string().exactOptional(),
        updated_at__gt_or_isnull: z.string().exactOptional(),
        updated_at__gte: z.string().exactOptional(),
        updated_at__gte_or_isnull: z.string().exactOptional(),
        updated_at__lt: z.string().exactOptional(),
        updated_at__lt_or_isnull: z.string().exactOptional(),
        updated_at__lte: z.string().exactOptional(),
        updated_at__lte_or_isnull: z.string().exactOptional(),
        user: z.string().exactOptional(),
      }),
    )
    .output(PaginatedAccountRoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRoles: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        display_name: z.string().max(100).nullable().exactOptional(),
        email: z.email().meta({ readOnly: true }),
        id: z.uuid().meta({ readOnly: true }),
        is_active: z.boolean().meta({ readOnly: true }),
        is_integration: z.boolean().exactOptional(),
        is_manager: z.boolean().exactOptional(),
        is_on_duty: z.boolean().meta({ readOnly: true }),
        is_worker: z.boolean().exactOptional(),
        last_time_location: z.url().meta({ readOnly: true }),
        phone: z.string().max(128).exactOptional(),
        route_end_address: NestedAddressSchema.nullable().exactOptional(),
        route_start_address: NestedAddressSchema.nullable().exactOptional(),
        show_unassigned: z.boolean().exactOptional(),
        signature_image: z.url().meta({ readOnly: true }),
        state: AccountRoleStateEnumSchema.meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().exactOptional(),
        vehicle_capacity: z
          .array(z.int().min(-2147483648).max(2147483647))
          .nullable()
          .exactOptional(),
        vehicle_profile: VehicleProfileEnumSchema.exactOptional(),
        vehicle_registration_number: z.string().max(32).exactOptional(),
        vehicle_service_time_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
        vehicle_speed_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountRolesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(AccountRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRolesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        account: z.url(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        display_name: z.string().max(100).nullable().exactOptional(),
        email: z.email().meta({ readOnly: true }),
        is_active: z.boolean().meta({ readOnly: true }),
        is_integration: z.boolean().exactOptional(),
        is_manager: z.boolean().exactOptional(),
        is_on_duty: z.boolean().meta({ readOnly: true }),
        is_worker: z.boolean().exactOptional(),
        last_time_location: z.url().meta({ readOnly: true }),
        phone: z.string().max(128).exactOptional(),
        route_end_address: NestedAddressSchema.nullable().exactOptional(),
        route_start_address: NestedAddressSchema.nullable().exactOptional(),
        show_unassigned: z.boolean().exactOptional(),
        signature_image: z.url().meta({ readOnly: true }),
        state: AccountRoleStateEnumSchema.meta({ readOnly: true }),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }),
        url: z.url().meta({ readOnly: true }),
        user: z.url().exactOptional(),
        vehicle_capacity: z
          .array(z.int().min(-2147483648).max(2147483647))
          .nullable()
          .exactOptional(),
        vehicle_profile: VehicleProfileEnumSchema.exactOptional(),
        vehicle_registration_number: z.string().max(32).exactOptional(),
        vehicle_service_time_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
        vehicle_speed_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountRolesId: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountRolesId: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        account: z.url().exactOptional(),
        activated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        created_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        deleted_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        display_name: z.string().max(100).nullable().exactOptional(),
        email: z.email().meta({ readOnly: true }).exactOptional(),
        is_active: z.boolean().meta({ readOnly: true }).exactOptional(),
        is_integration: z.boolean().exactOptional(),
        is_manager: z.boolean().exactOptional(),
        is_on_duty: z.boolean().meta({ readOnly: true }).exactOptional(),
        is_worker: z.boolean().exactOptional(),
        last_time_location: z.url().meta({ readOnly: true }).exactOptional(),
        phone: z.string().max(128).exactOptional(),
        route_end_address: NestedAddressSchema.nullable().exactOptional(),
        route_start_address: NestedAddressSchema.nullable().exactOptional(),
        show_unassigned: z.boolean().exactOptional(),
        signature_image: z.url().meta({ readOnly: true }).exactOptional(),
        state: AccountRoleStateEnumSchema.meta({ readOnly: true }).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
        url: z.url().meta({ readOnly: true }).exactOptional(),
        user: z.url().exactOptional(),
        vehicle_capacity: z
          .array(z.int().min(-2147483648).max(2147483647))
          .nullable()
          .exactOptional(),
        vehicle_profile: VehicleProfileEnumSchema.exactOptional(),
        vehicle_registration_number: z.string().max(32).exactOptional(),
        vehicle_service_time_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
        vehicle_speed_factor: z
          .string()
          .regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)
          .exactOptional(),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRolesIdActivate: t.procedure
    .input(
      z.object({
        format: z.enum(['json', 'xml']).exactOptional(),
        id: z.uuid(),
        token: z.uuid().meta({ writeOnly: true }),
      }),
    )
    .output(AccountRoleActivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRolesIdNotify: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountRolesIdToken: t.procedure
    .input(z.object({ format: z.enum(['json', 'xml']).exactOptional(), id: z.uuid() }))
    .output(AccountRoleTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
