import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssigneeProximityEnumSchema,
  LocationSchema,
  NestedAddressSchema,
  NestedContactSchema,
  PaginatedTaskSerializerV2ListSchema,
  TaskAccountChangeSchema,
  TaskActionSchema,
  TaskAssignSchema,
  TaskCategoryEnumSchema,
  TaskListReorderRequestSchema,
  TaskSerializerV2Schema,
  TaskStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const tasksRouter = t.router({
  getTasks: t.procedure
    .input(
      v.partial(
        v.object({
          account: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          account__in: v.string(),
          address__apartment_number: v.string(),
          address__apartment_number__icontains: v.string(),
          address__apartment_number__in: v.string(),
          address__apartment_number__iregex: v.string(),
          address__apartment_number__istartswith: v.string(),
          address__apartment_number__search: v.string(),
          address__city: v.string(),
          address__city__icontains: v.string(),
          address__city__in: v.string(),
          address__city__iregex: v.string(),
          address__city__istartswith: v.string(),
          address__city__search: v.string(),
          address__country: v.string(),
          address__country__icontains: v.string(),
          address__country__in: v.string(),
          address__country__iregex: v.string(),
          address__country__istartswith: v.string(),
          address__country__search: v.string(),
          address__country_code: v.string(),
          address__country_code__icontains: v.string(),
          address__country_code__in: v.string(),
          address__country_code__iregex: v.string(),
          address__country_code__istartswith: v.string(),
          address__country_code__search: v.string(),
          address__formatted_address: v.string(),
          address__formatted_address__icontains: v.string(),
          address__formatted_address__in: v.string(),
          address__formatted_address__iregex: v.string(),
          address__formatted_address__istartswith: v.string(),
          address__formatted_address__search: v.string(),
          address__geocode_failed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          address__geocode_failed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          address__geocode_failed_at__gt: v.string(),
          address__geocode_failed_at__gt_or_isnull: v.string(),
          address__geocode_failed_at__gte: v.string(),
          address__geocode_failed_at__gte_or_isnull: v.string(),
          address__geocode_failed_at__lt: v.string(),
          address__geocode_failed_at__lt_or_isnull: v.string(),
          address__geocode_failed_at__lte: v.string(),
          address__geocode_failed_at__lte_or_isnull: v.string(),
          address__geocoded_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          address__geocoded_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          address__geocoded_at__gt: v.string(),
          address__geocoded_at__gt_or_isnull: v.string(),
          address__geocoded_at__gte: v.string(),
          address__geocoded_at__gte_or_isnull: v.string(),
          address__geocoded_at__lt: v.string(),
          address__geocoded_at__lt_or_isnull: v.string(),
          address__geocoded_at__lte: v.string(),
          address__geocoded_at__lte_or_isnull: v.string(),
          address__google_place_id: v.string(),
          address__google_place_id__icontains: v.string(),
          address__google_place_id__in: v.string(),
          address__google_place_id__iregex: v.string(),
          address__google_place_id__istartswith: v.string(),
          address__google_place_id__search: v.string(),
          address__house_number: v.string(),
          address__house_number__icontains: v.string(),
          address__house_number__in: v.string(),
          address__house_number__iregex: v.string(),
          address__house_number__istartswith: v.string(),
          address__house_number__search: v.string(),
          address__point_of_interest: v.string(),
          address__point_of_interest__icontains: v.string(),
          address__point_of_interest__in: v.string(),
          address__point_of_interest__iregex: v.string(),
          address__point_of_interest__istartswith: v.string(),
          address__point_of_interest__search: v.string(),
          address__postal_code: v.string(),
          address__postal_code__icontains: v.string(),
          address__postal_code__in: v.string(),
          address__postal_code__iregex: v.string(),
          address__postal_code__istartswith: v.string(),
          address__postal_code__search: v.string(),
          address__raw_address: v.string(),
          address__raw_address__icontains: v.string(),
          address__raw_address__in: v.string(),
          address__raw_address__iregex: v.string(),
          address__raw_address__istartswith: v.string(),
          address__raw_address__search: v.string(),
          address__state: v.string(),
          address__state__icontains: v.string(),
          address__state__in: v.string(),
          address__state__iregex: v.string(),
          address__state__istartswith: v.string(),
          address__state__search: v.string(),
          address__street: v.string(),
          address__street__icontains: v.string(),
          address__street__in: v.string(),
          address__street__iregex: v.string(),
          address__street__istartswith: v.string(),
          address__street__search: v.string(),
          address_data: v.string(),
          address_id: v.string(),
          address_id__in: v.string(),
          address_id__isnull: v.string(),
          assignee: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          assignee__email: v.string(),
          assignee__email__icontains: v.string(),
          assignee__email__iregex: v.string(),
          assignee__email__isnull: v.string(),
          assignee__email__istartswith: v.string(),
          assignee__email__search: v.string(),
          assignee__first_name: v.string(),
          assignee__first_name__icontains: v.string(),
          assignee__first_name__iregex: v.string(),
          assignee__first_name__isnull: v.string(),
          assignee__first_name__istartswith: v.string(),
          assignee__first_name__search: v.string(),
          assignee__in: v.string(),
          assignee__last_name: v.string(),
          assignee__last_name__icontains: v.string(),
          assignee__last_name__iregex: v.string(),
          assignee__last_name__isnull: v.string(),
          assignee__last_name__istartswith: v.string(),
          assignee__last_name__search: v.string(),
          assignee__phone: v.string(),
          assignee__phone__icontains: v.string(),
          assignee__phone__iregex: v.string(),
          assignee__phone__isnull: v.string(),
          assignee__phone__istartswith: v.string(),
          assignee__phone__search: v.string(),
          assignee_id: v.string(),
          assignee_id__in: v.string(),
          assignee_id__isnull: v.string(),
          assignee_proximity: v.picklist(['away', 'near']),
          assignee_proximity__in: v.string(),
          barcodes__contained_by: v.string(),
          barcodes__contains: v.string(),
          barcodes__isnull: v.boolean(),
          barcodes__overlap: v.string(),
          cancelled_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          cancelled_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          cancelled_at__gt: v.string(),
          cancelled_at__gt_or_isnull: v.string(),
          cancelled_at__gte: v.string(),
          cancelled_at__gte_or_isnull: v.string(),
          cancelled_at__lt: v.string(),
          cancelled_at__lt_or_isnull: v.string(),
          cancelled_at__lte: v.string(),
          cancelled_at__lte_or_isnull: v.string(),
          category: v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse']),
          category__in: v.string(),
          complete_after__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          complete_after__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          complete_after__gt: v.string(),
          complete_after__gt_or_isnull: v.string(),
          complete_after__gte: v.string(),
          complete_after__gte_or_isnull: v.string(),
          complete_after__lt: v.string(),
          complete_after__lt_or_isnull: v.string(),
          complete_after__lte: v.string(),
          complete_after__lte_or_isnull: v.string(),
          complete_before__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          complete_before__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          complete_before__gt: v.string(),
          complete_before__gt_or_isnull: v.string(),
          complete_before__gte: v.string(),
          complete_before__gte_or_isnull: v.string(),
          complete_before__lt: v.string(),
          complete_before__lt_or_isnull: v.string(),
          complete_before__lte: v.string(),
          complete_before__lte_or_isnull: v.string(),
          completed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          completed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          completed_at__gt: v.string(),
          completed_at__gt_or_isnull: v.string(),
          completed_at__gte: v.string(),
          completed_at__gte_or_isnull: v.string(),
          completed_at__lt: v.string(),
          completed_at__lt_or_isnull: v.string(),
          completed_at__lte: v.string(),
          completed_at__lte_or_isnull: v.string(),
          contact__company__icontains: v.string(),
          contact__company__in: v.string(),
          contact__company__iregex: v.string(),
          contact__company__istartswith: v.string(),
          contact__company__search: v.string(),
          contact__email: v.string(),
          contact__email__icontains: v.string(),
          contact__email__in: v.string(),
          contact__email__iregex: v.string(),
          contact__email__istartswith: v.string(),
          contact__email__search: v.string(),
          contact__emails__contained_by: v.string(),
          contact__emails__contains: v.string(),
          contact__emails__isnull: v.boolean(),
          contact__emails__overlap: v.string(),
          contact__name: v.string(),
          contact__name__icontains: v.string(),
          contact__name__in: v.string(),
          contact__name__iregex: v.string(),
          contact__name__istartswith: v.string(),
          contact__name__search: v.string(),
          contact__notes: v.string(),
          contact__notes__icontains: v.string(),
          contact__notes__in: v.string(),
          contact__notes__iregex: v.string(),
          contact__notes__istartswith: v.string(),
          contact__notes__search: v.string(),
          contact__phone: v.string(),
          contact__phone__icontains: v.string(),
          contact__phone__in: v.string(),
          contact__phone__iregex: v.string(),
          contact__phone__istartswith: v.string(),
          contact__phone__search: v.string(),
          contact__phones__contained_by: v.string(),
          contact__phones__contains: v.string(),
          contact__phones__isnull: v.boolean(),
          contact__phones__overlap: v.string(),
          contact_data: v.string(),
          contact_id: v.string(),
          contact_id__in: v.string(),
          contact_id__isnull: v.string(),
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
          created_by: v.string(),
          created_by__in: v.string(),
          created_by__isnull: v.string(),
          cursor: v.pipe(v.number(), v.integer()),
          description: v.string(),
          description__icontains: v.string(),
          description__iregex: v.string(),
          description__istartswith: v.string(),
          description__search: v.string(),
          duration: v.string(),
          duration__gt: v.string(),
          duration__gte: v.string(),
          duration__lt: v.string(),
          duration__lte: v.string(),
          external_id: v.string(),
          external_id__icontains: v.string(),
          external_id__in: v.string(),
          external_id__iregex: v.string(),
          external_id__isnull: v.string(),
          external_id__istartswith: v.string(),
          external_id__search: v.string(),
          format: v.picklist(['json', 'xml']),
          id: v.string(),
          id__in: v.string(),
          is_optimal: v.string(),
          is_optimal__isnull: v.string(),
          metadata__accepted_distance: v.string(),
          metadata__accepted_distance__gt: v.string(),
          metadata__accepted_distance__gte: v.string(),
          metadata__accepted_distance__lt: v.string(),
          metadata__accepted_distance__lte: v.string(),
          metadata__accepted_duration: v.string(),
          metadata__accepted_duration__gt: v.string(),
          metadata__accepted_duration__gte: v.string(),
          metadata__accepted_duration__lt: v.string(),
          metadata__accepted_duration__lte: v.string(),
          metadata__active_distance: v.string(),
          metadata__active_distance__gt: v.string(),
          metadata__active_distance__gte: v.string(),
          metadata__active_distance__lt: v.string(),
          metadata__active_distance__lte: v.string(),
          metadata__active_duration: v.string(),
          metadata__active_duration__gt: v.string(),
          metadata__active_duration__gte: v.string(),
          metadata__active_duration__lt: v.string(),
          metadata__active_duration__lte: v.string(),
          metadata__assigned_distance: v.string(),
          metadata__assigned_distance__gt: v.string(),
          metadata__assigned_distance__gte: v.string(),
          metadata__assigned_distance__lt: v.string(),
          metadata__assigned_distance__lte: v.string(),
          metadata__assigned_duration: v.string(),
          metadata__assigned_duration__gt: v.string(),
          metadata__assigned_duration__gte: v.string(),
          metadata__assigned_duration__lt: v.string(),
          metadata__assigned_duration__lte: v.string(),
          metadata__cancelled_distance: v.string(),
          metadata__cancelled_distance__gt: v.string(),
          metadata__cancelled_distance__gte: v.string(),
          metadata__cancelled_distance__lt: v.string(),
          metadata__cancelled_distance__lte: v.string(),
          metadata__cancelled_duration: v.string(),
          metadata__cancelled_duration__gt: v.string(),
          metadata__cancelled_duration__gte: v.string(),
          metadata__cancelled_duration__lt: v.string(),
          metadata__cancelled_duration__lte: v.string(),
          metadata__completed_distance: v.string(),
          metadata__completed_distance__gt: v.string(),
          metadata__completed_distance__gte: v.string(),
          metadata__completed_distance__lt: v.string(),
          metadata__completed_distance__lte: v.string(),
          metadata__completed_duration: v.string(),
          metadata__completed_duration__gt: v.string(),
          metadata__completed_duration__gte: v.string(),
          metadata__completed_duration__lt: v.string(),
          metadata__completed_duration__lte: v.string(),
          metadata__documents_count: v.string(),
          metadata__documents_count__gt: v.string(),
          metadata__documents_count__gte: v.string(),
          metadata__documents_count__lt: v.string(),
          metadata__documents_count__lte: v.string(),
          metadata__events_count: v.string(),
          metadata__events_count__gt: v.string(),
          metadata__events_count__gte: v.string(),
          metadata__events_count__lt: v.string(),
          metadata__events_count__lte: v.string(),
          metadata__failed_distance: v.string(),
          metadata__failed_distance__gt: v.string(),
          metadata__failed_distance__gte: v.string(),
          metadata__failed_distance__lt: v.string(),
          metadata__failed_distance__lte: v.string(),
          metadata__failed_duration: v.string(),
          metadata__failed_duration__gt: v.string(),
          metadata__failed_duration__gte: v.string(),
          metadata__failed_duration__lt: v.string(),
          metadata__failed_duration__lte: v.string(),
          metadata__forms_completed_count: v.string(),
          metadata__forms_completed_count__gt: v.string(),
          metadata__forms_completed_count__gte: v.string(),
          metadata__forms_completed_count__lt: v.string(),
          metadata__forms_completed_count__lte: v.string(),
          metadata__forms_count: v.string(),
          metadata__forms_count__gt: v.string(),
          metadata__forms_count__gte: v.string(),
          metadata__forms_count__lt: v.string(),
          metadata__forms_count__lte: v.string(),
          metadata__last_accepted_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_accepted_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_accepted_at__gt: v.string(),
          metadata__last_accepted_at__gt_or_isnull: v.string(),
          metadata__last_accepted_at__gte: v.string(),
          metadata__last_accepted_at__gte_or_isnull: v.string(),
          metadata__last_accepted_at__lt: v.string(),
          metadata__last_accepted_at__lt_or_isnull: v.string(),
          metadata__last_accepted_at__lte: v.string(),
          metadata__last_accepted_at__lte_or_isnull: v.string(),
          metadata__last_active_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_active_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_active_at__gt: v.string(),
          metadata__last_active_at__gt_or_isnull: v.string(),
          metadata__last_active_at__gte: v.string(),
          metadata__last_active_at__gte_or_isnull: v.string(),
          metadata__last_active_at__lt: v.string(),
          metadata__last_active_at__lt_or_isnull: v.string(),
          metadata__last_active_at__lte: v.string(),
          metadata__last_active_at__lte_or_isnull: v.string(),
          metadata__last_assigned_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_assigned_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_assigned_at__gt: v.string(),
          metadata__last_assigned_at__gt_or_isnull: v.string(),
          metadata__last_assigned_at__gte: v.string(),
          metadata__last_assigned_at__gte_or_isnull: v.string(),
          metadata__last_assigned_at__lt: v.string(),
          metadata__last_assigned_at__lt_or_isnull: v.string(),
          metadata__last_assigned_at__lte: v.string(),
          metadata__last_assigned_at__lte_or_isnull: v.string(),
          metadata__last_cancelled_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_cancelled_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_cancelled_at__gt: v.string(),
          metadata__last_cancelled_at__gt_or_isnull: v.string(),
          metadata__last_cancelled_at__gte: v.string(),
          metadata__last_cancelled_at__gte_or_isnull: v.string(),
          metadata__last_cancelled_at__lt: v.string(),
          metadata__last_cancelled_at__lt_or_isnull: v.string(),
          metadata__last_cancelled_at__lte: v.string(),
          metadata__last_cancelled_at__lte_or_isnull: v.string(),
          metadata__last_completed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_completed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_completed_at__gt: v.string(),
          metadata__last_completed_at__gt_or_isnull: v.string(),
          metadata__last_completed_at__gte: v.string(),
          metadata__last_completed_at__gte_or_isnull: v.string(),
          metadata__last_completed_at__lt: v.string(),
          metadata__last_completed_at__lt_or_isnull: v.string(),
          metadata__last_completed_at__lte: v.string(),
          metadata__last_completed_at__lte_or_isnull: v.string(),
          metadata__last_failed_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_failed_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_failed_at__gt: v.string(),
          metadata__last_failed_at__gt_or_isnull: v.string(),
          metadata__last_failed_at__gte: v.string(),
          metadata__last_failed_at__gte_or_isnull: v.string(),
          metadata__last_failed_at__lt: v.string(),
          metadata__last_failed_at__lt_or_isnull: v.string(),
          metadata__last_failed_at__lte: v.string(),
          metadata__last_failed_at__lte_or_isnull: v.string(),
          metadata__last_transit_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_transit_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_transit_at__gt: v.string(),
          metadata__last_transit_at__gt_or_isnull: v.string(),
          metadata__last_transit_at__gte: v.string(),
          metadata__last_transit_at__gte_or_isnull: v.string(),
          metadata__last_transit_at__lt: v.string(),
          metadata__last_transit_at__lt_or_isnull: v.string(),
          metadata__last_transit_at__lte: v.string(),
          metadata__last_transit_at__lte_or_isnull: v.string(),
          metadata__last_unassigned_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_unassigned_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          metadata__last_unassigned_at__gt: v.string(),
          metadata__last_unassigned_at__gt_or_isnull: v.string(),
          metadata__last_unassigned_at__gte: v.string(),
          metadata__last_unassigned_at__gte_or_isnull: v.string(),
          metadata__last_unassigned_at__lt: v.string(),
          metadata__last_unassigned_at__lt_or_isnull: v.string(),
          metadata__last_unassigned_at__lte: v.string(),
          metadata__last_unassigned_at__lte_or_isnull: v.string(),
          metadata__signatures_count: v.string(),
          metadata__signatures_count__gt: v.string(),
          metadata__signatures_count__gte: v.string(),
          metadata__signatures_count__lt: v.string(),
          metadata__signatures_count__lte: v.string(),
          metadata__task_event_notes_count: v.string(),
          metadata__task_event_notes_count__gt: v.string(),
          metadata__task_event_notes_count__gte: v.string(),
          metadata__task_event_notes_count__lt: v.string(),
          metadata__task_event_notes_count__lte: v.string(),
          metadata__transit_distance: v.string(),
          metadata__transit_distance__gt: v.string(),
          metadata__transit_distance__gte: v.string(),
          metadata__transit_distance__lt: v.string(),
          metadata__transit_distance__lte: v.string(),
          metadata__transit_duration: v.string(),
          metadata__transit_duration__gt: v.string(),
          metadata__transit_duration__gte: v.string(),
          metadata__transit_duration__lt: v.string(),
          metadata__transit_duration__lte: v.string(),
          metadata__unassigned_distance: v.string(),
          metadata__unassigned_distance__gt: v.string(),
          metadata__unassigned_distance__gte: v.string(),
          metadata__unassigned_distance__lt: v.string(),
          metadata__unassigned_distance__lte: v.string(),
          metadata__unassigned_duration: v.string(),
          metadata__unassigned_duration__gt: v.string(),
          metadata__unassigned_duration__gte: v.string(),
          metadata__unassigned_duration__lt: v.string(),
          metadata__unassigned_duration__lte: v.string(),
          'metafields__namespace:key': v.string(),
          order: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          order__auto_assign: v.string(),
          order__created_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          order__created_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          order__created_at__gt: v.string(),
          order__created_at__gt_or_isnull: v.string(),
          order__created_at__gte: v.string(),
          order__created_at__gte_or_isnull: v.string(),
          order__created_at__lt: v.string(),
          order__created_at__lt_or_isnull: v.string(),
          order__created_at__lte: v.string(),
          order__created_at__lte_or_isnull: v.string(),
          order__created_by: v.string(),
          order__created_by__in: v.string(),
          order__created_by__isnull: v.string(),
          order__external_id: v.string(),
          order__external_id__icontains: v.string(),
          order__external_id__in: v.string(),
          order__external_id__iregex: v.string(),
          order__external_id__isnull: v.string(),
          order__external_id__istartswith: v.string(),
          order__external_id__search: v.string(),
          order__in: v.string(),
          order__orderer: v.string(),
          order__orderer__company: v.string(),
          order__orderer__company__icontains: v.string(),
          order__orderer__company__iexact: v.string(),
          order__orderer__company__istartswith: v.string(),
          order__orderer__emails__contained_by: v.string(),
          order__orderer__emails__contains: v.string(),
          order__orderer__emails__overlap: v.string(),
          order__orderer__name: v.string(),
          order__orderer__name__icontains: v.string(),
          order__orderer__name__iexact: v.string(),
          order__orderer__name__istartswith: v.string(),
          order__orderer__notes: v.string(),
          order__orderer__notes__icontains: v.string(),
          order__orderer__notes__iexact: v.string(),
          order__orderer__notes__istartswith: v.string(),
          order__orderer__phones__contained_by: v.string(),
          order__orderer__phones__contains: v.string(),
          order__orderer__phones__overlap: v.string(),
          order__reference: v.string(),
          order__reference__icontains: v.string(),
          order__reference__in: v.string(),
          order__reference__iregex: v.string(),
          order__reference__istartswith: v.string(),
          order__reference__search: v.string(),
          order_id: v.string(),
          order_id__in: v.string(),
          order_id__isnull: v.string(),
          orderer: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          orderer__id: v.string(),
          orderer__id__in: v.string(),
          orderer__id__isnull: v.string(),
          orderer__in: v.string(),
          orderer__name: v.string(),
          orderer__name__icontains: v.string(),
          orderer_id: v.string(),
          orderer_id__in: v.string(),
          orderer_id__isnull: v.string(),
          ordering: v.string(),
          owner_id: v.string(),
          owner_id__in: v.string(),
          owner_id__isnull: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          position__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          position__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          position__gt: v.string(),
          position__gt_or_isnull: v.string(),
          position__gte: v.string(),
          position__gte_or_isnull: v.string(),
          position__lt: v.string(),
          position__lt_or_isnull: v.string(),
          position__lte: v.string(),
          position__lte_or_isnull: v.string(),
          previous_assignees__contained_by: v.string(),
          previous_assignees__contains: v.string(),
          previous_assignees__isnull: v.boolean(),
          previous_assignees__overlap: v.string(),
          priority: v.string(),
          priority__gt: v.string(),
          priority__gte: v.string(),
          priority__in: v.string(),
          priority__lt: v.string(),
          priority__lte: v.string(),
          receiver: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          receiver__in: v.string(),
          receiver_id: v.string(),
          receiver_id__in: v.string(),
          receiver_id__isnull: v.string(),
          reference: v.string(),
          reference__icontains: v.string(),
          reference__in: v.string(),
          reference__iregex: v.string(),
          reference__istartswith: v.string(),
          reference__search: v.string(),
          route: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          route__in: v.string(),
          route_id: v.string(),
          route_id__in: v.string(),
          route_id__isnull: v.string(),
          scheduled_time__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          scheduled_time__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          scheduled_time__gt: v.string(),
          scheduled_time__gt_or_isnull: v.string(),
          scheduled_time__gte: v.string(),
          scheduled_time__gte_or_isnull: v.string(),
          scheduled_time__lt: v.string(),
          scheduled_time__lt_or_isnull: v.string(),
          scheduled_time__lte: v.string(),
          scheduled_time__lte_or_isnull: v.string(),
          search: v.string(),
          size__contained_by: v.string(),
          size__contains: v.string(),
          size__isnull: v.boolean(),
          size__overlap: v.string(),
          state: v.picklist([
            'unassigned',
            'assigned',
            'accepted',
            'transit',
            'active',
            'completed',
            'failed',
            'cancelled',
          ]),
          state__in: v.string(),
          state__in_or_isnull: v.string(),
          state__not_in: v.string(),
          state__not_in_or_isnull: v.string(),
          task_import: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          task_import__in: v.string(),
          unassignee_id: v.string(),
          unassignee_id__in: v.string(),
          unassignee_id__isnull: v.string(),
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
          updated_at_delay_latest: v.boolean(),
        }),
      ),
    )
    .output(PaginatedTaskSerializerV2ListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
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
      }),
    )
    .output(TaskSerializerV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksReorder: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        assign_tasks: v.array(v.pipe(v.string(), v.url())),
        assignee: v.nullable(v.pipe(v.string(), v.url())),
        reorder_tasks: v.array(v.pipe(v.string(), v.url())),
      }),
    )
    .output(TaskListReorderRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksReposition: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        id: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
          ),
        ),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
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
      }),
    )
    .output(TaskSerializerV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    )
    .output(TaskSerializerV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
        actions: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        created_at: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true })),
        issues: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
          v.metadata({ readOnly: true }),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.pipe(v.string(), v.metadata({ readOnly: true })),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true })),
        trackers: v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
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
      }),
    )
    .output(TaskSerializerV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.optional(v.pipe(v.string(), v.url())),
        actions: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
        address: v.optional(NestedAddressSchema),
        assignee: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        assignee_proximity: v.optional(
          v.pipe(AssigneeProximityEnumSchema, v.metadata({ readOnly: true })),
        ),
        auto_assign: v.optional(v.boolean()),
        barcodes: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        cancelled_at: v.optional(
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
        category: v.optional(TaskCategoryEnumSchema),
        complete_after: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        complete_before: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.optional(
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
        contact: v.optional(NestedContactSchema),
        contact_address: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        contact_address_external_id: v.optional(
          v.pipe(v.nullable(v.string()), v.metadata({ writeOnly: true })),
        ),
        counts: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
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
        description: v.optional(v.string()),
        documents: v.optional(v.array(v.pipe(v.string(), v.url()))),
        duration: v.optional(v.nullable(v.object({}))),
        external_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
        forms: v.optional(v.pipe(v.record(v.string(), v.any()), v.metadata({ readOnly: true }))),
        issues: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ readOnly: true }))),
            v.metadata({ readOnly: true }),
          ),
        ),
        metafields: v.optional(v.record(v.string(), v.any())),
        order: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        orderer: v.optional(
          v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ writeOnly: true })),
        ),
        orderer_name: v.optional(v.pipe(v.string(), v.metadata({ readOnly: true }))),
        position: v.optional(
          v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799))),
        ),
        priority: v.optional(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        ),
        reference: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
        route: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
        scheduled_time: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        signatures: v.optional(v.array(v.pipe(v.string(), v.url()))),
        size: v.optional(
          v.nullable(
            v.array(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            ),
          ),
        ),
        state: v.optional(v.pipe(TaskStateEnumSchema, v.metadata({ readOnly: true }))),
        trackers: v.optional(
          v.pipe(v.array(v.pipe(v.string(), v.url())), v.metadata({ readOnly: true })),
        ),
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
      }),
    )
    .output(TaskSerializerV2Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAccept: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAccountChange: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        account: v.pipe(v.string(), v.url()),
      }),
    )
    .output(TaskAccountChangeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdActivate: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAssign: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        assignee: v.pipe(v.string(), v.url()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskAssignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdComplete: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdDocuments: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    )
    .output(TaskSerializerV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdEvents: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    )
    .output(TaskSerializerV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdFail: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdReject: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdSignatures: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
      }),
    )
    .output(TaskSerializerV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdTransit: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdUnaccept: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdUnassign: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xml'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        order__orderer__company: v.optional(v.string()),
        order__orderer__company__icontains: v.optional(v.string()),
        order__orderer__company__iexact: v.optional(v.string()),
        order__orderer__company__istartswith: v.optional(v.string()),
        order__orderer__emails__contained_by: v.optional(v.string()),
        order__orderer__emails__contains: v.optional(v.string()),
        order__orderer__emails__overlap: v.optional(v.string()),
        order__orderer__name: v.optional(v.string()),
        order__orderer__name__icontains: v.optional(v.string()),
        order__orderer__name__iexact: v.optional(v.string()),
        order__orderer__name__istartswith: v.optional(v.string()),
        order__orderer__notes: v.optional(v.string()),
        order__orderer__notes__icontains: v.optional(v.string()),
        order__orderer__notes__iexact: v.optional(v.string()),
        order__orderer__notes__istartswith: v.optional(v.string()),
        order__orderer__phones__contained_by: v.optional(v.string()),
        order__orderer__phones__contains: v.optional(v.string()),
        order__orderer__phones__overlap: v.optional(v.string()),
        location: v.optional(v.nullable(LocationSchema)),
        notes: v.optional(v.string()),
      }),
    )
    .output(TaskActionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
