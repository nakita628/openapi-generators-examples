import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          account__in: Schema.optionalKey(Schema.String),
          address__apartment_number: Schema.optionalKey(Schema.String),
          address__apartment_number__icontains: Schema.optionalKey(Schema.String),
          address__apartment_number__in: Schema.optionalKey(Schema.String),
          address__apartment_number__iregex: Schema.optionalKey(Schema.String),
          address__apartment_number__istartswith: Schema.optionalKey(Schema.String),
          address__apartment_number__search: Schema.optionalKey(Schema.String),
          address__city: Schema.optionalKey(Schema.String),
          address__city__icontains: Schema.optionalKey(Schema.String),
          address__city__in: Schema.optionalKey(Schema.String),
          address__city__iregex: Schema.optionalKey(Schema.String),
          address__city__istartswith: Schema.optionalKey(Schema.String),
          address__city__search: Schema.optionalKey(Schema.String),
          address__country: Schema.optionalKey(Schema.String),
          address__country__icontains: Schema.optionalKey(Schema.String),
          address__country__in: Schema.optionalKey(Schema.String),
          address__country__iregex: Schema.optionalKey(Schema.String),
          address__country__istartswith: Schema.optionalKey(Schema.String),
          address__country__search: Schema.optionalKey(Schema.String),
          address__country_code: Schema.optionalKey(Schema.String),
          address__country_code__icontains: Schema.optionalKey(Schema.String),
          address__country_code__in: Schema.optionalKey(Schema.String),
          address__country_code__iregex: Schema.optionalKey(Schema.String),
          address__country_code__istartswith: Schema.optionalKey(Schema.String),
          address__country_code__search: Schema.optionalKey(Schema.String),
          address__formatted_address: Schema.optionalKey(Schema.String),
          address__formatted_address__icontains: Schema.optionalKey(Schema.String),
          address__formatted_address__in: Schema.optionalKey(Schema.String),
          address__formatted_address__iregex: Schema.optionalKey(Schema.String),
          address__formatted_address__istartswith: Schema.optionalKey(Schema.String),
          address__formatted_address__search: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocode_failed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocode_failed_at__gt: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gte: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lt: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lte: Schema.optionalKey(Schema.String),
          address__geocode_failed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocoded_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          address__geocoded_at__gt: Schema.optionalKey(Schema.String),
          address__geocoded_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__gte: Schema.optionalKey(Schema.String),
          address__geocoded_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__lt: Schema.optionalKey(Schema.String),
          address__geocoded_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          address__geocoded_at__lte: Schema.optionalKey(Schema.String),
          address__geocoded_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          address__google_place_id: Schema.optionalKey(Schema.String),
          address__google_place_id__icontains: Schema.optionalKey(Schema.String),
          address__google_place_id__in: Schema.optionalKey(Schema.String),
          address__google_place_id__iregex: Schema.optionalKey(Schema.String),
          address__google_place_id__istartswith: Schema.optionalKey(Schema.String),
          address__google_place_id__search: Schema.optionalKey(Schema.String),
          address__house_number: Schema.optionalKey(Schema.String),
          address__house_number__icontains: Schema.optionalKey(Schema.String),
          address__house_number__in: Schema.optionalKey(Schema.String),
          address__house_number__iregex: Schema.optionalKey(Schema.String),
          address__house_number__istartswith: Schema.optionalKey(Schema.String),
          address__house_number__search: Schema.optionalKey(Schema.String),
          address__point_of_interest: Schema.optionalKey(Schema.String),
          address__point_of_interest__icontains: Schema.optionalKey(Schema.String),
          address__point_of_interest__in: Schema.optionalKey(Schema.String),
          address__point_of_interest__iregex: Schema.optionalKey(Schema.String),
          address__point_of_interest__istartswith: Schema.optionalKey(Schema.String),
          address__point_of_interest__search: Schema.optionalKey(Schema.String),
          address__postal_code: Schema.optionalKey(Schema.String),
          address__postal_code__icontains: Schema.optionalKey(Schema.String),
          address__postal_code__in: Schema.optionalKey(Schema.String),
          address__postal_code__iregex: Schema.optionalKey(Schema.String),
          address__postal_code__istartswith: Schema.optionalKey(Schema.String),
          address__postal_code__search: Schema.optionalKey(Schema.String),
          address__raw_address: Schema.optionalKey(Schema.String),
          address__raw_address__icontains: Schema.optionalKey(Schema.String),
          address__raw_address__in: Schema.optionalKey(Schema.String),
          address__raw_address__iregex: Schema.optionalKey(Schema.String),
          address__raw_address__istartswith: Schema.optionalKey(Schema.String),
          address__raw_address__search: Schema.optionalKey(Schema.String),
          address__state: Schema.optionalKey(Schema.String),
          address__state__icontains: Schema.optionalKey(Schema.String),
          address__state__in: Schema.optionalKey(Schema.String),
          address__state__iregex: Schema.optionalKey(Schema.String),
          address__state__istartswith: Schema.optionalKey(Schema.String),
          address__state__search: Schema.optionalKey(Schema.String),
          address__street: Schema.optionalKey(Schema.String),
          address__street__icontains: Schema.optionalKey(Schema.String),
          address__street__in: Schema.optionalKey(Schema.String),
          address__street__iregex: Schema.optionalKey(Schema.String),
          address__street__istartswith: Schema.optionalKey(Schema.String),
          address__street__search: Schema.optionalKey(Schema.String),
          address_data: Schema.optionalKey(Schema.String),
          address_id: Schema.optionalKey(Schema.String),
          address_id__in: Schema.optionalKey(Schema.String),
          address_id__isnull: Schema.optionalKey(Schema.String),
          assignee: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          assignee__email: Schema.optionalKey(Schema.String),
          assignee__email__icontains: Schema.optionalKey(Schema.String),
          assignee__email__iregex: Schema.optionalKey(Schema.String),
          assignee__email__isnull: Schema.optionalKey(Schema.String),
          assignee__email__istartswith: Schema.optionalKey(Schema.String),
          assignee__email__search: Schema.optionalKey(Schema.String),
          assignee__first_name: Schema.optionalKey(Schema.String),
          assignee__first_name__icontains: Schema.optionalKey(Schema.String),
          assignee__first_name__iregex: Schema.optionalKey(Schema.String),
          assignee__first_name__isnull: Schema.optionalKey(Schema.String),
          assignee__first_name__istartswith: Schema.optionalKey(Schema.String),
          assignee__first_name__search: Schema.optionalKey(Schema.String),
          assignee__in: Schema.optionalKey(Schema.String),
          assignee__last_name: Schema.optionalKey(Schema.String),
          assignee__last_name__icontains: Schema.optionalKey(Schema.String),
          assignee__last_name__iregex: Schema.optionalKey(Schema.String),
          assignee__last_name__isnull: Schema.optionalKey(Schema.String),
          assignee__last_name__istartswith: Schema.optionalKey(Schema.String),
          assignee__last_name__search: Schema.optionalKey(Schema.String),
          assignee__phone: Schema.optionalKey(Schema.String),
          assignee__phone__icontains: Schema.optionalKey(Schema.String),
          assignee__phone__iregex: Schema.optionalKey(Schema.String),
          assignee__phone__isnull: Schema.optionalKey(Schema.String),
          assignee__phone__istartswith: Schema.optionalKey(Schema.String),
          assignee__phone__search: Schema.optionalKey(Schema.String),
          assignee_id: Schema.optionalKey(Schema.String),
          assignee_id__in: Schema.optionalKey(Schema.String),
          assignee_id__isnull: Schema.optionalKey(Schema.String),
          assignee_proximity: Schema.optionalKey(Schema.Literals(['away', 'near'])),
          assignee_proximity__in: Schema.optionalKey(Schema.String),
          barcodes__contained_by: Schema.optionalKey(Schema.String),
          barcodes__contains: Schema.optionalKey(Schema.String),
          barcodes__isnull: Schema.optionalKey(Schema.Boolean),
          barcodes__overlap: Schema.optionalKey(Schema.String),
          cancelled_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cancelled_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          cancelled_at__gt: Schema.optionalKey(Schema.String),
          cancelled_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__gte: Schema.optionalKey(Schema.String),
          cancelled_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__lt: Schema.optionalKey(Schema.String),
          cancelled_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          cancelled_at__lte: Schema.optionalKey(Schema.String),
          cancelled_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(
            Schema.Literals(['assignment', 'pick_up', 'drop_off', 'warehouse']),
          ),
          category__in: Schema.optionalKey(Schema.String),
          complete_after__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_after__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_after__gt: Schema.optionalKey(Schema.String),
          complete_after__gt_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__gte: Schema.optionalKey(Schema.String),
          complete_after__gte_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__lt: Schema.optionalKey(Schema.String),
          complete_after__lt_or_isnull: Schema.optionalKey(Schema.String),
          complete_after__lte: Schema.optionalKey(Schema.String),
          complete_after__lte_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_before__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          complete_before__gt: Schema.optionalKey(Schema.String),
          complete_before__gt_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__gte: Schema.optionalKey(Schema.String),
          complete_before__gte_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__lt: Schema.optionalKey(Schema.String),
          complete_before__lt_or_isnull: Schema.optionalKey(Schema.String),
          complete_before__lte: Schema.optionalKey(Schema.String),
          complete_before__lte_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          completed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          completed_at__gt: Schema.optionalKey(Schema.String),
          completed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__gte: Schema.optionalKey(Schema.String),
          completed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__lt: Schema.optionalKey(Schema.String),
          completed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          completed_at__lte: Schema.optionalKey(Schema.String),
          completed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          contact__company__icontains: Schema.optionalKey(Schema.String),
          contact__company__in: Schema.optionalKey(Schema.String),
          contact__company__iregex: Schema.optionalKey(Schema.String),
          contact__company__istartswith: Schema.optionalKey(Schema.String),
          contact__company__search: Schema.optionalKey(Schema.String),
          contact__email: Schema.optionalKey(Schema.String),
          contact__email__icontains: Schema.optionalKey(Schema.String),
          contact__email__in: Schema.optionalKey(Schema.String),
          contact__email__iregex: Schema.optionalKey(Schema.String),
          contact__email__istartswith: Schema.optionalKey(Schema.String),
          contact__email__search: Schema.optionalKey(Schema.String),
          contact__emails__contained_by: Schema.optionalKey(Schema.String),
          contact__emails__contains: Schema.optionalKey(Schema.String),
          contact__emails__isnull: Schema.optionalKey(Schema.Boolean),
          contact__emails__overlap: Schema.optionalKey(Schema.String),
          contact__name: Schema.optionalKey(Schema.String),
          contact__name__icontains: Schema.optionalKey(Schema.String),
          contact__name__in: Schema.optionalKey(Schema.String),
          contact__name__iregex: Schema.optionalKey(Schema.String),
          contact__name__istartswith: Schema.optionalKey(Schema.String),
          contact__name__search: Schema.optionalKey(Schema.String),
          contact__notes: Schema.optionalKey(Schema.String),
          contact__notes__icontains: Schema.optionalKey(Schema.String),
          contact__notes__in: Schema.optionalKey(Schema.String),
          contact__notes__iregex: Schema.optionalKey(Schema.String),
          contact__notes__istartswith: Schema.optionalKey(Schema.String),
          contact__notes__search: Schema.optionalKey(Schema.String),
          contact__phone: Schema.optionalKey(Schema.String),
          contact__phone__icontains: Schema.optionalKey(Schema.String),
          contact__phone__in: Schema.optionalKey(Schema.String),
          contact__phone__iregex: Schema.optionalKey(Schema.String),
          contact__phone__istartswith: Schema.optionalKey(Schema.String),
          contact__phone__search: Schema.optionalKey(Schema.String),
          contact__phones__contained_by: Schema.optionalKey(Schema.String),
          contact__phones__contains: Schema.optionalKey(Schema.String),
          contact__phones__isnull: Schema.optionalKey(Schema.Boolean),
          contact__phones__overlap: Schema.optionalKey(Schema.String),
          contact_data: Schema.optionalKey(Schema.String),
          contact_id: Schema.optionalKey(Schema.String),
          contact_id__in: Schema.optionalKey(Schema.String),
          contact_id__isnull: Schema.optionalKey(Schema.String),
          created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          created_at__gt: Schema.optionalKey(Schema.String),
          created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__gte: Schema.optionalKey(Schema.String),
          created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lt: Schema.optionalKey(Schema.String),
          created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          created_at__lte: Schema.optionalKey(Schema.String),
          created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          created_by: Schema.optionalKey(Schema.String),
          created_by__in: Schema.optionalKey(Schema.String),
          created_by__isnull: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          description: Schema.optionalKey(Schema.String),
          description__icontains: Schema.optionalKey(Schema.String),
          description__iregex: Schema.optionalKey(Schema.String),
          description__istartswith: Schema.optionalKey(Schema.String),
          description__search: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.String),
          duration__gt: Schema.optionalKey(Schema.String),
          duration__gte: Schema.optionalKey(Schema.String),
          duration__lt: Schema.optionalKey(Schema.String),
          duration__lte: Schema.optionalKey(Schema.String),
          external_id: Schema.optionalKey(Schema.String),
          external_id__icontains: Schema.optionalKey(Schema.String),
          external_id__in: Schema.optionalKey(Schema.String),
          external_id__iregex: Schema.optionalKey(Schema.String),
          external_id__isnull: Schema.optionalKey(Schema.String),
          external_id__istartswith: Schema.optionalKey(Schema.String),
          external_id__search: Schema.optionalKey(Schema.String),
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.optionalKey(Schema.String),
          id__in: Schema.optionalKey(Schema.String),
          is_optimal: Schema.optionalKey(Schema.String),
          is_optimal__isnull: Schema.optionalKey(Schema.String),
          metadata__accepted_distance: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__gt: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__gte: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__lt: Schema.optionalKey(Schema.String),
          metadata__accepted_distance__lte: Schema.optionalKey(Schema.String),
          metadata__accepted_duration: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__gt: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__gte: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__lt: Schema.optionalKey(Schema.String),
          metadata__accepted_duration__lte: Schema.optionalKey(Schema.String),
          metadata__active_distance: Schema.optionalKey(Schema.String),
          metadata__active_distance__gt: Schema.optionalKey(Schema.String),
          metadata__active_distance__gte: Schema.optionalKey(Schema.String),
          metadata__active_distance__lt: Schema.optionalKey(Schema.String),
          metadata__active_distance__lte: Schema.optionalKey(Schema.String),
          metadata__active_duration: Schema.optionalKey(Schema.String),
          metadata__active_duration__gt: Schema.optionalKey(Schema.String),
          metadata__active_duration__gte: Schema.optionalKey(Schema.String),
          metadata__active_duration__lt: Schema.optionalKey(Schema.String),
          metadata__active_duration__lte: Schema.optionalKey(Schema.String),
          metadata__assigned_distance: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__gt: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__gte: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__lt: Schema.optionalKey(Schema.String),
          metadata__assigned_distance__lte: Schema.optionalKey(Schema.String),
          metadata__assigned_duration: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__gt: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__gte: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__lt: Schema.optionalKey(Schema.String),
          metadata__assigned_duration__lte: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__gt: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__gte: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__lt: Schema.optionalKey(Schema.String),
          metadata__cancelled_distance__lte: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__gt: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__gte: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__lt: Schema.optionalKey(Schema.String),
          metadata__cancelled_duration__lte: Schema.optionalKey(Schema.String),
          metadata__completed_distance: Schema.optionalKey(Schema.String),
          metadata__completed_distance__gt: Schema.optionalKey(Schema.String),
          metadata__completed_distance__gte: Schema.optionalKey(Schema.String),
          metadata__completed_distance__lt: Schema.optionalKey(Schema.String),
          metadata__completed_distance__lte: Schema.optionalKey(Schema.String),
          metadata__completed_duration: Schema.optionalKey(Schema.String),
          metadata__completed_duration__gt: Schema.optionalKey(Schema.String),
          metadata__completed_duration__gte: Schema.optionalKey(Schema.String),
          metadata__completed_duration__lt: Schema.optionalKey(Schema.String),
          metadata__completed_duration__lte: Schema.optionalKey(Schema.String),
          metadata__documents_count: Schema.optionalKey(Schema.String),
          metadata__documents_count__gt: Schema.optionalKey(Schema.String),
          metadata__documents_count__gte: Schema.optionalKey(Schema.String),
          metadata__documents_count__lt: Schema.optionalKey(Schema.String),
          metadata__documents_count__lte: Schema.optionalKey(Schema.String),
          metadata__events_count: Schema.optionalKey(Schema.String),
          metadata__events_count__gt: Schema.optionalKey(Schema.String),
          metadata__events_count__gte: Schema.optionalKey(Schema.String),
          metadata__events_count__lt: Schema.optionalKey(Schema.String),
          metadata__events_count__lte: Schema.optionalKey(Schema.String),
          metadata__failed_distance: Schema.optionalKey(Schema.String),
          metadata__failed_distance__gt: Schema.optionalKey(Schema.String),
          metadata__failed_distance__gte: Schema.optionalKey(Schema.String),
          metadata__failed_distance__lt: Schema.optionalKey(Schema.String),
          metadata__failed_distance__lte: Schema.optionalKey(Schema.String),
          metadata__failed_duration: Schema.optionalKey(Schema.String),
          metadata__failed_duration__gt: Schema.optionalKey(Schema.String),
          metadata__failed_duration__gte: Schema.optionalKey(Schema.String),
          metadata__failed_duration__lt: Schema.optionalKey(Schema.String),
          metadata__failed_duration__lte: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__gt: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__gte: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__lt: Schema.optionalKey(Schema.String),
          metadata__forms_completed_count__lte: Schema.optionalKey(Schema.String),
          metadata__forms_count: Schema.optionalKey(Schema.String),
          metadata__forms_count__gt: Schema.optionalKey(Schema.String),
          metadata__forms_count__gte: Schema.optionalKey(Schema.String),
          metadata__forms_count__lt: Schema.optionalKey(Schema.String),
          metadata__forms_count__lte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_accepted_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_accepted_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_accepted_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_active_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_active_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_active_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_active_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_assigned_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_assigned_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_assigned_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_cancelled_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_cancelled_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_cancelled_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_completed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_completed_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_completed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_failed_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_failed_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_failed_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_transit_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_transit_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_transit_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_unassigned_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          metadata__last_unassigned_at__gt: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gte: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lt: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lte: Schema.optionalKey(Schema.String),
          metadata__last_unassigned_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          metadata__signatures_count: Schema.optionalKey(Schema.String),
          metadata__signatures_count__gt: Schema.optionalKey(Schema.String),
          metadata__signatures_count__gte: Schema.optionalKey(Schema.String),
          metadata__signatures_count__lt: Schema.optionalKey(Schema.String),
          metadata__signatures_count__lte: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__gt: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__gte: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__lt: Schema.optionalKey(Schema.String),
          metadata__task_event_notes_count__lte: Schema.optionalKey(Schema.String),
          metadata__transit_distance: Schema.optionalKey(Schema.String),
          metadata__transit_distance__gt: Schema.optionalKey(Schema.String),
          metadata__transit_distance__gte: Schema.optionalKey(Schema.String),
          metadata__transit_distance__lt: Schema.optionalKey(Schema.String),
          metadata__transit_distance__lte: Schema.optionalKey(Schema.String),
          metadata__transit_duration: Schema.optionalKey(Schema.String),
          metadata__transit_duration__gt: Schema.optionalKey(Schema.String),
          metadata__transit_duration__gte: Schema.optionalKey(Schema.String),
          metadata__transit_duration__lt: Schema.optionalKey(Schema.String),
          metadata__transit_duration__lte: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__gt: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__gte: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__lt: Schema.optionalKey(Schema.String),
          metadata__unassigned_distance__lte: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__gt: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__gte: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__lt: Schema.optionalKey(Schema.String),
          metadata__unassigned_duration__lte: Schema.optionalKey(Schema.String),
          'metafields__namespace:key': Schema.optionalKey(Schema.String),
          order: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          order__auto_assign: Schema.optionalKey(Schema.String),
          order__created_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order__created_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          order__created_at__gt: Schema.optionalKey(Schema.String),
          order__created_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__gte: Schema.optionalKey(Schema.String),
          order__created_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__lt: Schema.optionalKey(Schema.String),
          order__created_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          order__created_at__lte: Schema.optionalKey(Schema.String),
          order__created_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          order__created_by: Schema.optionalKey(Schema.String),
          order__created_by__in: Schema.optionalKey(Schema.String),
          order__created_by__isnull: Schema.optionalKey(Schema.String),
          order__external_id: Schema.optionalKey(Schema.String),
          order__external_id__icontains: Schema.optionalKey(Schema.String),
          order__external_id__in: Schema.optionalKey(Schema.String),
          order__external_id__iregex: Schema.optionalKey(Schema.String),
          order__external_id__isnull: Schema.optionalKey(Schema.String),
          order__external_id__istartswith: Schema.optionalKey(Schema.String),
          order__external_id__search: Schema.optionalKey(Schema.String),
          order__in: Schema.optionalKey(Schema.String),
          order__orderer: Schema.optionalKey(Schema.String),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          order__reference: Schema.optionalKey(Schema.String),
          order__reference__icontains: Schema.optionalKey(Schema.String),
          order__reference__in: Schema.optionalKey(Schema.String),
          order__reference__iregex: Schema.optionalKey(Schema.String),
          order__reference__istartswith: Schema.optionalKey(Schema.String),
          order__reference__search: Schema.optionalKey(Schema.String),
          order_id: Schema.optionalKey(Schema.String),
          order_id__in: Schema.optionalKey(Schema.String),
          order_id__isnull: Schema.optionalKey(Schema.String),
          orderer: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          orderer__id: Schema.optionalKey(Schema.String),
          orderer__id__in: Schema.optionalKey(Schema.String),
          orderer__id__isnull: Schema.optionalKey(Schema.String),
          orderer__in: Schema.optionalKey(Schema.String),
          orderer__name: Schema.optionalKey(Schema.String),
          orderer__name__icontains: Schema.optionalKey(Schema.String),
          orderer_id: Schema.optionalKey(Schema.String),
          orderer_id__in: Schema.optionalKey(Schema.String),
          orderer_id__isnull: Schema.optionalKey(Schema.String),
          ordering: Schema.optionalKey(Schema.String),
          owner_id: Schema.optionalKey(Schema.String),
          owner_id__in: Schema.optionalKey(Schema.String),
          owner_id__isnull: Schema.optionalKey(Schema.String),
          page_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          position__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          position__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          position__gt: Schema.optionalKey(Schema.String),
          position__gt_or_isnull: Schema.optionalKey(Schema.String),
          position__gte: Schema.optionalKey(Schema.String),
          position__gte_or_isnull: Schema.optionalKey(Schema.String),
          position__lt: Schema.optionalKey(Schema.String),
          position__lt_or_isnull: Schema.optionalKey(Schema.String),
          position__lte: Schema.optionalKey(Schema.String),
          position__lte_or_isnull: Schema.optionalKey(Schema.String),
          previous_assignees__contained_by: Schema.optionalKey(Schema.String),
          previous_assignees__contains: Schema.optionalKey(Schema.String),
          previous_assignees__isnull: Schema.optionalKey(Schema.Boolean),
          previous_assignees__overlap: Schema.optionalKey(Schema.String),
          priority: Schema.optionalKey(Schema.String),
          priority__gt: Schema.optionalKey(Schema.String),
          priority__gte: Schema.optionalKey(Schema.String),
          priority__in: Schema.optionalKey(Schema.String),
          priority__lt: Schema.optionalKey(Schema.String),
          priority__lte: Schema.optionalKey(Schema.String),
          receiver: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          receiver__in: Schema.optionalKey(Schema.String),
          receiver_id: Schema.optionalKey(Schema.String),
          receiver_id__in: Schema.optionalKey(Schema.String),
          receiver_id__isnull: Schema.optionalKey(Schema.String),
          reference: Schema.optionalKey(Schema.String),
          reference__icontains: Schema.optionalKey(Schema.String),
          reference__in: Schema.optionalKey(Schema.String),
          reference__iregex: Schema.optionalKey(Schema.String),
          reference__istartswith: Schema.optionalKey(Schema.String),
          reference__search: Schema.optionalKey(Schema.String),
          route: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          route__in: Schema.optionalKey(Schema.String),
          route_id: Schema.optionalKey(Schema.String),
          route_id__in: Schema.optionalKey(Schema.String),
          route_id__isnull: Schema.optionalKey(Schema.String),
          scheduled_time__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduled_time__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduled_time__gt: Schema.optionalKey(Schema.String),
          scheduled_time__gt_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__gte: Schema.optionalKey(Schema.String),
          scheduled_time__gte_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__lt: Schema.optionalKey(Schema.String),
          scheduled_time__lt_or_isnull: Schema.optionalKey(Schema.String),
          scheduled_time__lte: Schema.optionalKey(Schema.String),
          scheduled_time__lte_or_isnull: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          size__contained_by: Schema.optionalKey(Schema.String),
          size__contains: Schema.optionalKey(Schema.String),
          size__isnull: Schema.optionalKey(Schema.Boolean),
          size__overlap: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(
            Schema.Literals([
              'unassigned',
              'assigned',
              'accepted',
              'transit',
              'active',
              'completed',
              'failed',
              'cancelled',
            ]),
          ),
          state__in: Schema.optionalKey(Schema.String),
          state__in_or_isnull: Schema.optionalKey(Schema.String),
          state__not_in: Schema.optionalKey(Schema.String),
          state__not_in_or_isnull: Schema.optionalKey(Schema.String),
          task_import: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          task_import__in: Schema.optionalKey(Schema.String),
          unassignee_id: Schema.optionalKey(Schema.String),
          unassignee_id__in: Schema.optionalKey(Schema.String),
          unassignee_id__isnull: Schema.optionalKey(Schema.String),
          updated_at__date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__date_or_isnull: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          updated_at__gt: Schema.optionalKey(Schema.String),
          updated_at__gt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__gte: Schema.optionalKey(Schema.String),
          updated_at__gte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lt: Schema.optionalKey(Schema.String),
          updated_at__lt_or_isnull: Schema.optionalKey(Schema.String),
          updated_at__lte: Schema.optionalKey(Schema.String),
          updated_at__lte_or_isnull: Schema.optionalKey(Schema.String),
          updated_at_delay_latest: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedTaskSerializerV2ListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          address: Schema.optionalKey(NestedAddressSchema),
          assignee: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
          auto_assign: Schema.optionalKey(Schema.Boolean),
          barcodes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          cancelled_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          category: Schema.optionalKey(TaskCategoryEnumSchema),
          complete_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          complete_before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          completed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          contact: Schema.optionalKey(NestedContactSchema),
          contact_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          contact_address_external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
            readOnly: true,
          }),
          metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          order: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          orderer: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          orderer_name: Schema.String.annotate({ readOnly: true }),
          position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(253402300799),
              ),
            ),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          route: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          scheduled_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          signatures: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          ),
          state: TaskStateEnumSchema.annotate({ readOnly: true }),
          trackers: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ readOnly: true }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksReorder: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          assign_tasks: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          assignee: Schema.NullOr(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          reorder_tasks: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskListReorderRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksReposition: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          address: Schema.optionalKey(NestedAddressSchema),
          assignee: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
          auto_assign: Schema.optionalKey(Schema.Boolean),
          barcodes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          cancelled_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          category: Schema.optionalKey(TaskCategoryEnumSchema),
          complete_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          complete_before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          completed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          contact: Schema.optionalKey(NestedContactSchema),
          contact_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          contact_address_external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          id: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
          issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
            readOnly: true,
          }),
          metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          order: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          orderer: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          orderer_name: Schema.String.annotate({ readOnly: true }),
          position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(253402300799),
              ),
            ),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          route: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          scheduled_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          signatures: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          ),
          state: TaskStateEnumSchema.annotate({ readOnly: true }),
          trackers: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ readOnly: true }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          actions: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          address: Schema.optionalKey(NestedAddressSchema),
          assignee: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          assignee_proximity: AssigneeProximityEnumSchema.annotate({ readOnly: true }),
          auto_assign: Schema.optionalKey(Schema.Boolean),
          barcodes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          cancelled_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          category: Schema.optionalKey(TaskCategoryEnumSchema),
          complete_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          complete_before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          completed_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          contact: Schema.optionalKey(NestedContactSchema),
          contact_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          contact_address_external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          counts: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          created_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          forms: Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          issues: Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({
            readOnly: true,
          }),
          metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          order: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          orderer: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          orderer_name: Schema.String.annotate({ readOnly: true }),
          position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(253402300799),
              ),
            ),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          route: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          scheduled_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          signatures: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          ),
          state: TaskStateEnumSchema.annotate({ readOnly: true }),
          trackers: Schema.Array(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ).annotate({ readOnly: true }),
          updated_at: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ readOnly: true }),
          url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            readOnly: true,
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          ),
          actions: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          ),
          address: Schema.optionalKey(NestedAddressSchema),
          assignee: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          assignee_proximity: Schema.optionalKey(
            AssigneeProximityEnumSchema.annotate({ readOnly: true }),
          ),
          auto_assign: Schema.optionalKey(Schema.Boolean),
          barcodes: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ),
          ),
          cancelled_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          category: Schema.optionalKey(TaskCategoryEnumSchema),
          complete_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          complete_before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          completed_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          contact: Schema.optionalKey(NestedContactSchema),
          contact_address: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          contact_address_external_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ writeOnly: true }),
          ),
          counts: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          description: Schema.optionalKey(Schema.String),
          documents: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          duration: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
          external_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 100, {
                  expected: 'a string of at most 100 characters',
                }),
              ),
            ),
          ),
          forms: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.Unknown).annotate({ readOnly: true }),
          ),
          issues: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ readOnly: true })).annotate({ readOnly: true }),
          ),
          metafields: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          order: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          orderer: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ writeOnly: true }),
          ),
          orderer_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
          position: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(253402300799),
              ),
            ),
          ),
          priority: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-2147483648),
              Schema.isLessThanOrEqualTo(2147483647),
            ),
          ),
          reference: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ),
          ),
          route: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          scheduled_time: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          signatures: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
          ),
          size: Schema.optionalKey(
            Schema.NullOr(
              Schema.Array(
                Schema.Number.check(
                  Schema.isInt(),
                  Schema.isGreaterThanOrEqualTo(-2147483648),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          ),
          state: Schema.optionalKey(TaskStateEnumSchema.annotate({ readOnly: true })),
          trackers: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ).annotate({ readOnly: true }),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ readOnly: true }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              readOnly: true,
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAccountChange: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          account: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskAccountChangeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdActivate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          assignee: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskAssignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdCancel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdComplete: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdFail: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTasksIdSignatures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSerializerV2Schema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdTransit: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdUnaccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTasksIdUnassign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['json', 'xml'])),
          id: Schema.String.check(Schema.isUUID()),
          order__orderer__company: Schema.optionalKey(Schema.String),
          order__orderer__company__icontains: Schema.optionalKey(Schema.String),
          order__orderer__company__iexact: Schema.optionalKey(Schema.String),
          order__orderer__company__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__emails__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__emails__contains: Schema.optionalKey(Schema.String),
          order__orderer__emails__overlap: Schema.optionalKey(Schema.String),
          order__orderer__name: Schema.optionalKey(Schema.String),
          order__orderer__name__icontains: Schema.optionalKey(Schema.String),
          order__orderer__name__iexact: Schema.optionalKey(Schema.String),
          order__orderer__name__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__notes: Schema.optionalKey(Schema.String),
          order__orderer__notes__icontains: Schema.optionalKey(Schema.String),
          order__orderer__notes__iexact: Schema.optionalKey(Schema.String),
          order__orderer__notes__istartswith: Schema.optionalKey(Schema.String),
          order__orderer__phones__contained_by: Schema.optionalKey(Schema.String),
          order__orderer__phones__contains: Schema.optionalKey(Schema.String),
          order__orderer__phones__overlap: Schema.optionalKey(Schema.String),
          location: Schema.optionalKey(Schema.NullOr(LocationSchema)),
          notes: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskActionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
