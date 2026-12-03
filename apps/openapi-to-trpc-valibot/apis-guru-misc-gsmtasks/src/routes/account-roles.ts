import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          account: v.string(),
          activated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          activated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          activated_at__gt: v.string(),
          activated_at__gt_or_isnull: v.string(),
          activated_at__gte: v.string(),
          activated_at__gte_or_isnull: v.string(),
          activated_at__lt: v.string(),
          activated_at__lt_or_isnull: v.string(),
          activated_at__lte: v.string(),
          activated_at__lte_or_isnull: v.string(),
          created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          created_at__gt: v.string(),
          created_at__gt_or_isnull: v.string(),
          created_at__gte: v.string(),
          created_at__gte_or_isnull: v.string(),
          created_at__lt: v.string(),
          created_at__lt_or_isnull: v.string(),
          created_at__lte: v.string(),
          created_at__lte_or_isnull: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          deleted_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          deleted_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          deleted_at__gt: v.string(),
          deleted_at__gt_or_isnull: v.string(),
          deleted_at__gte: v.string(),
          deleted_at__gte_or_isnull: v.string(),
          deleted_at__lt: v.string(),
          deleted_at__lt_or_isnull: v.string(),
          deleted_at__lte: v.string(),
          deleted_at__lte_or_isnull: v.string(),
          display_name: v.string(),
          format: v.picklist(['json', 'xml']),
          is_active: v.boolean(),
          is_integration: v.string(),
          is_manager: v.string(),
          is_worker: v.string(),
          ordering: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          search: v.string(),
          state: v.picklist(['inactive', 'active', 'deleted']),
          state__in: v.string(),
          state__in_or_isnull: v.string(),
          state__not_in: v.string(),
          state__not_in_or_isnull: v.string(),
          updated_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          updated_at__gt: v.string(),
          updated_at__gt_or_isnull: v.string(),
          updated_at__gte: v.string(),
          updated_at__gte_or_isnull: v.string(),
          updated_at__lt: v.string(),
          updated_at__lt_or_isnull: v.string(),
          updated_at__lte: v.string(),
          updated_at__lte_or_isnull: v.string(),
          user: v.string(),
        }),
      ),
    )
    .output(PaginatedAccountRoleListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRoles: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountRolesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountRoleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAccountRolesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.pipe(v.string(), v.url()),
        activated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        deleted_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true })),
        is_active: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        state: v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true })),
        updated_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccountRolesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchAccountRolesId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        account: v.optional(v.pipe(v.string(), v.url())),
        activated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        deleted_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        display_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        email: v.optional(v.pipe(v.pipe(v.string(), v.email()), v.metadata({ readOnly: true }))),
        is_active: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        is_integration: v.optional(v.boolean()),
        is_manager: v.optional(v.boolean()),
        is_on_duty: v.optional(v.pipe(v.boolean(), v.metadata({ readOnly: true }))),
        is_worker: v.optional(v.boolean()),
        last_time_location: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        phone: v.optional(v.pipe(v.string(), v.maxCodePoints(128))),
        route_end_address: v.optional(v.nullable(NestedAddressSchema)),
        route_start_address: v.optional(v.nullable(NestedAddressSchema)),
        show_unassigned: v.optional(v.boolean()),
        signature_image: v.optional(
          v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
        ),
        state: v.optional(v.pipe(AccountRoleStateEnumSchema, v.metadata({ readOnly: true }))),
        updated_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        url: v.optional(v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true }))),
        user: v.optional(v.pipe(v.string(), v.url())),
        vehicle_capacity: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        vehicle_profile: v.optional(VehicleProfileEnumSchema),
        vehicle_registration_number: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
        vehicle_service_time_factor: v.optional(
          v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/)),
        ),
        vehicle_speed_factor: v.optional(v.pipe(v.string(), v.regex(/^-?\d{0,1}(?:\.\d{0,1})?$/))),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRolesIdActivate: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        token: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ writeOnly: true }),
        ),
      }),
    )
    .output(AccountRoleActivationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAccountRolesIdNotify: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountRoleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccountRolesIdToken: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(AccountRoleTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
