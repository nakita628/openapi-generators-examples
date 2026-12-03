import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  AssigneeProximityEnumSchema,
  LocationSchema,
  NestedAddressSchema,
  NestedContactSchema,
  TaskCategoryEnumSchema,
  TaskStateEnumSchema,
} from '../components'

export const getTasks = os
  .route({ method: 'GET', path: '/tasks/', tags: ['tasks'] })
  .input(
    v.object({
      account: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      account__in: v.optional(v.string()),
      address__apartment_number: v.optional(v.string()),
      address__apartment_number__icontains: v.optional(v.string()),
      address__apartment_number__in: v.optional(v.string()),
      address__apartment_number__iregex: v.optional(v.string()),
      address__apartment_number__istartswith: v.optional(v.string()),
      address__apartment_number__search: v.optional(v.string()),
      address__city: v.optional(v.string()),
      address__city__icontains: v.optional(v.string()),
      address__city__in: v.optional(v.string()),
      address__city__iregex: v.optional(v.string()),
      address__city__istartswith: v.optional(v.string()),
      address__city__search: v.optional(v.string()),
      address__country: v.optional(v.string()),
      address__country__icontains: v.optional(v.string()),
      address__country__in: v.optional(v.string()),
      address__country__iregex: v.optional(v.string()),
      address__country__istartswith: v.optional(v.string()),
      address__country__search: v.optional(v.string()),
      address__country_code: v.optional(v.string()),
      address__country_code__icontains: v.optional(v.string()),
      address__country_code__in: v.optional(v.string()),
      address__country_code__iregex: v.optional(v.string()),
      address__country_code__istartswith: v.optional(v.string()),
      address__country_code__search: v.optional(v.string()),
      address__formatted_address: v.optional(v.string()),
      address__formatted_address__icontains: v.optional(v.string()),
      address__formatted_address__in: v.optional(v.string()),
      address__formatted_address__iregex: v.optional(v.string()),
      address__formatted_address__istartswith: v.optional(v.string()),
      address__formatted_address__search: v.optional(v.string()),
      address__geocode_failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocode_failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocode_failed_at__gt: v.optional(v.string()),
      address__geocode_failed_at__gt_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__gte: v.optional(v.string()),
      address__geocode_failed_at__gte_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__lt: v.optional(v.string()),
      address__geocode_failed_at__lt_or_isnull: v.optional(v.string()),
      address__geocode_failed_at__lte: v.optional(v.string()),
      address__geocode_failed_at__lte_or_isnull: v.optional(v.string()),
      address__geocoded_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocoded_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      address__geocoded_at__gt: v.optional(v.string()),
      address__geocoded_at__gt_or_isnull: v.optional(v.string()),
      address__geocoded_at__gte: v.optional(v.string()),
      address__geocoded_at__gte_or_isnull: v.optional(v.string()),
      address__geocoded_at__lt: v.optional(v.string()),
      address__geocoded_at__lt_or_isnull: v.optional(v.string()),
      address__geocoded_at__lte: v.optional(v.string()),
      address__geocoded_at__lte_or_isnull: v.optional(v.string()),
      address__google_place_id: v.optional(v.string()),
      address__google_place_id__icontains: v.optional(v.string()),
      address__google_place_id__in: v.optional(v.string()),
      address__google_place_id__iregex: v.optional(v.string()),
      address__google_place_id__istartswith: v.optional(v.string()),
      address__google_place_id__search: v.optional(v.string()),
      address__house_number: v.optional(v.string()),
      address__house_number__icontains: v.optional(v.string()),
      address__house_number__in: v.optional(v.string()),
      address__house_number__iregex: v.optional(v.string()),
      address__house_number__istartswith: v.optional(v.string()),
      address__house_number__search: v.optional(v.string()),
      address__point_of_interest: v.optional(v.string()),
      address__point_of_interest__icontains: v.optional(v.string()),
      address__point_of_interest__in: v.optional(v.string()),
      address__point_of_interest__iregex: v.optional(v.string()),
      address__point_of_interest__istartswith: v.optional(v.string()),
      address__point_of_interest__search: v.optional(v.string()),
      address__postal_code: v.optional(v.string()),
      address__postal_code__icontains: v.optional(v.string()),
      address__postal_code__in: v.optional(v.string()),
      address__postal_code__iregex: v.optional(v.string()),
      address__postal_code__istartswith: v.optional(v.string()),
      address__postal_code__search: v.optional(v.string()),
      address__raw_address: v.optional(v.string()),
      address__raw_address__icontains: v.optional(v.string()),
      address__raw_address__in: v.optional(v.string()),
      address__raw_address__iregex: v.optional(v.string()),
      address__raw_address__istartswith: v.optional(v.string()),
      address__raw_address__search: v.optional(v.string()),
      address__state: v.optional(v.string()),
      address__state__icontains: v.optional(v.string()),
      address__state__in: v.optional(v.string()),
      address__state__iregex: v.optional(v.string()),
      address__state__istartswith: v.optional(v.string()),
      address__state__search: v.optional(v.string()),
      address__street: v.optional(v.string()),
      address__street__icontains: v.optional(v.string()),
      address__street__in: v.optional(v.string()),
      address__street__iregex: v.optional(v.string()),
      address__street__istartswith: v.optional(v.string()),
      address__street__search: v.optional(v.string()),
      address_data: v.optional(v.string()),
      address_id: v.optional(v.string()),
      address_id__in: v.optional(v.string()),
      address_id__isnull: v.optional(v.string()),
      assignee: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      assignee__email: v.optional(v.string()),
      assignee__email__icontains: v.optional(v.string()),
      assignee__email__iregex: v.optional(v.string()),
      assignee__email__isnull: v.optional(v.string()),
      assignee__email__istartswith: v.optional(v.string()),
      assignee__email__search: v.optional(v.string()),
      assignee__first_name: v.optional(v.string()),
      assignee__first_name__icontains: v.optional(v.string()),
      assignee__first_name__iregex: v.optional(v.string()),
      assignee__first_name__isnull: v.optional(v.string()),
      assignee__first_name__istartswith: v.optional(v.string()),
      assignee__first_name__search: v.optional(v.string()),
      assignee__in: v.optional(v.string()),
      assignee__last_name: v.optional(v.string()),
      assignee__last_name__icontains: v.optional(v.string()),
      assignee__last_name__iregex: v.optional(v.string()),
      assignee__last_name__isnull: v.optional(v.string()),
      assignee__last_name__istartswith: v.optional(v.string()),
      assignee__last_name__search: v.optional(v.string()),
      assignee__phone: v.optional(v.string()),
      assignee__phone__icontains: v.optional(v.string()),
      assignee__phone__iregex: v.optional(v.string()),
      assignee__phone__isnull: v.optional(v.string()),
      assignee__phone__istartswith: v.optional(v.string()),
      assignee__phone__search: v.optional(v.string()),
      assignee_id: v.optional(v.string()),
      assignee_id__in: v.optional(v.string()),
      assignee_id__isnull: v.optional(v.string()),
      assignee_proximity: v.optional(v.picklist(['away', 'near'])),
      assignee_proximity__in: v.optional(v.string()),
      barcodes__contained_by: v.optional(v.string()),
      barcodes__contains: v.optional(v.string()),
      barcodes__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      barcodes__overlap: v.optional(v.string()),
      cancelled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cancelled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      cancelled_at__gt: v.optional(v.string()),
      cancelled_at__gt_or_isnull: v.optional(v.string()),
      cancelled_at__gte: v.optional(v.string()),
      cancelled_at__gte_or_isnull: v.optional(v.string()),
      cancelled_at__lt: v.optional(v.string()),
      cancelled_at__lt_or_isnull: v.optional(v.string()),
      cancelled_at__lte: v.optional(v.string()),
      cancelled_at__lte_or_isnull: v.optional(v.string()),
      category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
      category__in: v.optional(v.string()),
      complete_after__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_after__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_after__gt: v.optional(v.string()),
      complete_after__gt_or_isnull: v.optional(v.string()),
      complete_after__gte: v.optional(v.string()),
      complete_after__gte_or_isnull: v.optional(v.string()),
      complete_after__lt: v.optional(v.string()),
      complete_after__lt_or_isnull: v.optional(v.string()),
      complete_after__lte: v.optional(v.string()),
      complete_after__lte_or_isnull: v.optional(v.string()),
      complete_before__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_before__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      complete_before__gt: v.optional(v.string()),
      complete_before__gt_or_isnull: v.optional(v.string()),
      complete_before__gte: v.optional(v.string()),
      complete_before__gte_or_isnull: v.optional(v.string()),
      complete_before__lt: v.optional(v.string()),
      complete_before__lt_or_isnull: v.optional(v.string()),
      complete_before__lte: v.optional(v.string()),
      complete_before__lte_or_isnull: v.optional(v.string()),
      completed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      completed_at__gt: v.optional(v.string()),
      completed_at__gt_or_isnull: v.optional(v.string()),
      completed_at__gte: v.optional(v.string()),
      completed_at__gte_or_isnull: v.optional(v.string()),
      completed_at__lt: v.optional(v.string()),
      completed_at__lt_or_isnull: v.optional(v.string()),
      completed_at__lte: v.optional(v.string()),
      completed_at__lte_or_isnull: v.optional(v.string()),
      contact__company__icontains: v.optional(v.string()),
      contact__company__in: v.optional(v.string()),
      contact__company__iregex: v.optional(v.string()),
      contact__company__istartswith: v.optional(v.string()),
      contact__company__search: v.optional(v.string()),
      contact__email: v.optional(v.string()),
      contact__email__icontains: v.optional(v.string()),
      contact__email__in: v.optional(v.string()),
      contact__email__iregex: v.optional(v.string()),
      contact__email__istartswith: v.optional(v.string()),
      contact__email__search: v.optional(v.string()),
      contact__emails__contained_by: v.optional(v.string()),
      contact__emails__contains: v.optional(v.string()),
      contact__emails__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__emails__overlap: v.optional(v.string()),
      contact__name: v.optional(v.string()),
      contact__name__icontains: v.optional(v.string()),
      contact__name__in: v.optional(v.string()),
      contact__name__iregex: v.optional(v.string()),
      contact__name__istartswith: v.optional(v.string()),
      contact__name__search: v.optional(v.string()),
      contact__notes: v.optional(v.string()),
      contact__notes__icontains: v.optional(v.string()),
      contact__notes__in: v.optional(v.string()),
      contact__notes__iregex: v.optional(v.string()),
      contact__notes__istartswith: v.optional(v.string()),
      contact__notes__search: v.optional(v.string()),
      contact__phone: v.optional(v.string()),
      contact__phone__icontains: v.optional(v.string()),
      contact__phone__in: v.optional(v.string()),
      contact__phone__iregex: v.optional(v.string()),
      contact__phone__istartswith: v.optional(v.string()),
      contact__phone__search: v.optional(v.string()),
      contact__phones__contained_by: v.optional(v.string()),
      contact__phones__contains: v.optional(v.string()),
      contact__phones__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      contact__phones__overlap: v.optional(v.string()),
      contact_data: v.optional(v.string()),
      contact_id: v.optional(v.string()),
      contact_id__in: v.optional(v.string()),
      contact_id__isnull: v.optional(v.string()),
      created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      created_at__gt: v.optional(v.string()),
      created_at__gt_or_isnull: v.optional(v.string()),
      created_at__gte: v.optional(v.string()),
      created_at__gte_or_isnull: v.optional(v.string()),
      created_at__lt: v.optional(v.string()),
      created_at__lt_or_isnull: v.optional(v.string()),
      created_at__lte: v.optional(v.string()),
      created_at__lte_or_isnull: v.optional(v.string()),
      created_by: v.optional(v.string()),
      created_by__in: v.optional(v.string()),
      created_by__isnull: v.optional(v.string()),
      cursor: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      description: v.optional(v.string()),
      description__icontains: v.optional(v.string()),
      description__iregex: v.optional(v.string()),
      description__istartswith: v.optional(v.string()),
      description__search: v.optional(v.string()),
      duration: v.optional(v.string()),
      duration__gt: v.optional(v.string()),
      duration__gte: v.optional(v.string()),
      duration__lt: v.optional(v.string()),
      duration__lte: v.optional(v.string()),
      external_id: v.optional(v.string()),
      external_id__icontains: v.optional(v.string()),
      external_id__in: v.optional(v.string()),
      external_id__iregex: v.optional(v.string()),
      external_id__isnull: v.optional(v.string()),
      external_id__istartswith: v.optional(v.string()),
      external_id__search: v.optional(v.string()),
      format: v.optional(v.picklist(['json', 'xml'])),
      id: v.optional(v.string()),
      id__in: v.optional(v.string()),
      is_optimal: v.optional(v.string()),
      is_optimal__isnull: v.optional(v.string()),
      metadata__accepted_distance: v.optional(v.string()),
      metadata__accepted_distance__gt: v.optional(v.string()),
      metadata__accepted_distance__gte: v.optional(v.string()),
      metadata__accepted_distance__lt: v.optional(v.string()),
      metadata__accepted_distance__lte: v.optional(v.string()),
      metadata__accepted_duration: v.optional(v.string()),
      metadata__accepted_duration__gt: v.optional(v.string()),
      metadata__accepted_duration__gte: v.optional(v.string()),
      metadata__accepted_duration__lt: v.optional(v.string()),
      metadata__accepted_duration__lte: v.optional(v.string()),
      metadata__active_distance: v.optional(v.string()),
      metadata__active_distance__gt: v.optional(v.string()),
      metadata__active_distance__gte: v.optional(v.string()),
      metadata__active_distance__lt: v.optional(v.string()),
      metadata__active_distance__lte: v.optional(v.string()),
      metadata__active_duration: v.optional(v.string()),
      metadata__active_duration__gt: v.optional(v.string()),
      metadata__active_duration__gte: v.optional(v.string()),
      metadata__active_duration__lt: v.optional(v.string()),
      metadata__active_duration__lte: v.optional(v.string()),
      metadata__assigned_distance: v.optional(v.string()),
      metadata__assigned_distance__gt: v.optional(v.string()),
      metadata__assigned_distance__gte: v.optional(v.string()),
      metadata__assigned_distance__lt: v.optional(v.string()),
      metadata__assigned_distance__lte: v.optional(v.string()),
      metadata__assigned_duration: v.optional(v.string()),
      metadata__assigned_duration__gt: v.optional(v.string()),
      metadata__assigned_duration__gte: v.optional(v.string()),
      metadata__assigned_duration__lt: v.optional(v.string()),
      metadata__assigned_duration__lte: v.optional(v.string()),
      metadata__cancelled_distance: v.optional(v.string()),
      metadata__cancelled_distance__gt: v.optional(v.string()),
      metadata__cancelled_distance__gte: v.optional(v.string()),
      metadata__cancelled_distance__lt: v.optional(v.string()),
      metadata__cancelled_distance__lte: v.optional(v.string()),
      metadata__cancelled_duration: v.optional(v.string()),
      metadata__cancelled_duration__gt: v.optional(v.string()),
      metadata__cancelled_duration__gte: v.optional(v.string()),
      metadata__cancelled_duration__lt: v.optional(v.string()),
      metadata__cancelled_duration__lte: v.optional(v.string()),
      metadata__completed_distance: v.optional(v.string()),
      metadata__completed_distance__gt: v.optional(v.string()),
      metadata__completed_distance__gte: v.optional(v.string()),
      metadata__completed_distance__lt: v.optional(v.string()),
      metadata__completed_distance__lte: v.optional(v.string()),
      metadata__completed_duration: v.optional(v.string()),
      metadata__completed_duration__gt: v.optional(v.string()),
      metadata__completed_duration__gte: v.optional(v.string()),
      metadata__completed_duration__lt: v.optional(v.string()),
      metadata__completed_duration__lte: v.optional(v.string()),
      metadata__documents_count: v.optional(v.string()),
      metadata__documents_count__gt: v.optional(v.string()),
      metadata__documents_count__gte: v.optional(v.string()),
      metadata__documents_count__lt: v.optional(v.string()),
      metadata__documents_count__lte: v.optional(v.string()),
      metadata__events_count: v.optional(v.string()),
      metadata__events_count__gt: v.optional(v.string()),
      metadata__events_count__gte: v.optional(v.string()),
      metadata__events_count__lt: v.optional(v.string()),
      metadata__events_count__lte: v.optional(v.string()),
      metadata__failed_distance: v.optional(v.string()),
      metadata__failed_distance__gt: v.optional(v.string()),
      metadata__failed_distance__gte: v.optional(v.string()),
      metadata__failed_distance__lt: v.optional(v.string()),
      metadata__failed_distance__lte: v.optional(v.string()),
      metadata__failed_duration: v.optional(v.string()),
      metadata__failed_duration__gt: v.optional(v.string()),
      metadata__failed_duration__gte: v.optional(v.string()),
      metadata__failed_duration__lt: v.optional(v.string()),
      metadata__failed_duration__lte: v.optional(v.string()),
      metadata__forms_completed_count: v.optional(v.string()),
      metadata__forms_completed_count__gt: v.optional(v.string()),
      metadata__forms_completed_count__gte: v.optional(v.string()),
      metadata__forms_completed_count__lt: v.optional(v.string()),
      metadata__forms_completed_count__lte: v.optional(v.string()),
      metadata__forms_count: v.optional(v.string()),
      metadata__forms_count__gt: v.optional(v.string()),
      metadata__forms_count__gte: v.optional(v.string()),
      metadata__forms_count__lt: v.optional(v.string()),
      metadata__forms_count__lte: v.optional(v.string()),
      metadata__last_accepted_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_accepted_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_accepted_at__gt: v.optional(v.string()),
      metadata__last_accepted_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__gte: v.optional(v.string()),
      metadata__last_accepted_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__lt: v.optional(v.string()),
      metadata__last_accepted_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_accepted_at__lte: v.optional(v.string()),
      metadata__last_accepted_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_active_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_active_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_active_at__gt: v.optional(v.string()),
      metadata__last_active_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_active_at__gte: v.optional(v.string()),
      metadata__last_active_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_active_at__lt: v.optional(v.string()),
      metadata__last_active_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_active_at__lte: v.optional(v.string()),
      metadata__last_active_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_assigned_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_assigned_at__gt: v.optional(v.string()),
      metadata__last_assigned_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__gte: v.optional(v.string()),
      metadata__last_assigned_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__lt: v.optional(v.string()),
      metadata__last_assigned_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_assigned_at__lte: v.optional(v.string()),
      metadata__last_assigned_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_cancelled_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_cancelled_at__gt: v.optional(v.string()),
      metadata__last_cancelled_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__gte: v.optional(v.string()),
      metadata__last_cancelled_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__lt: v.optional(v.string()),
      metadata__last_cancelled_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_cancelled_at__lte: v.optional(v.string()),
      metadata__last_cancelled_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_completed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_completed_at__gt: v.optional(v.string()),
      metadata__last_completed_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__gte: v.optional(v.string()),
      metadata__last_completed_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__lt: v.optional(v.string()),
      metadata__last_completed_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_completed_at__lte: v.optional(v.string()),
      metadata__last_completed_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_failed_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_failed_at__gt: v.optional(v.string()),
      metadata__last_failed_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__gte: v.optional(v.string()),
      metadata__last_failed_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__lt: v.optional(v.string()),
      metadata__last_failed_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_failed_at__lte: v.optional(v.string()),
      metadata__last_failed_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_transit_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_transit_at__gt: v.optional(v.string()),
      metadata__last_transit_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__gte: v.optional(v.string()),
      metadata__last_transit_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__lt: v.optional(v.string()),
      metadata__last_transit_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_transit_at__lte: v.optional(v.string()),
      metadata__last_transit_at__lte_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_unassigned_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      metadata__last_unassigned_at__gt: v.optional(v.string()),
      metadata__last_unassigned_at__gt_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__gte: v.optional(v.string()),
      metadata__last_unassigned_at__gte_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__lt: v.optional(v.string()),
      metadata__last_unassigned_at__lt_or_isnull: v.optional(v.string()),
      metadata__last_unassigned_at__lte: v.optional(v.string()),
      metadata__last_unassigned_at__lte_or_isnull: v.optional(v.string()),
      metadata__signatures_count: v.optional(v.string()),
      metadata__signatures_count__gt: v.optional(v.string()),
      metadata__signatures_count__gte: v.optional(v.string()),
      metadata__signatures_count__lt: v.optional(v.string()),
      metadata__signatures_count__lte: v.optional(v.string()),
      metadata__task_event_notes_count: v.optional(v.string()),
      metadata__task_event_notes_count__gt: v.optional(v.string()),
      metadata__task_event_notes_count__gte: v.optional(v.string()),
      metadata__task_event_notes_count__lt: v.optional(v.string()),
      metadata__task_event_notes_count__lte: v.optional(v.string()),
      metadata__transit_distance: v.optional(v.string()),
      metadata__transit_distance__gt: v.optional(v.string()),
      metadata__transit_distance__gte: v.optional(v.string()),
      metadata__transit_distance__lt: v.optional(v.string()),
      metadata__transit_distance__lte: v.optional(v.string()),
      metadata__transit_duration: v.optional(v.string()),
      metadata__transit_duration__gt: v.optional(v.string()),
      metadata__transit_duration__gte: v.optional(v.string()),
      metadata__transit_duration__lt: v.optional(v.string()),
      metadata__transit_duration__lte: v.optional(v.string()),
      metadata__unassigned_distance: v.optional(v.string()),
      metadata__unassigned_distance__gt: v.optional(v.string()),
      metadata__unassigned_distance__gte: v.optional(v.string()),
      metadata__unassigned_distance__lt: v.optional(v.string()),
      metadata__unassigned_distance__lte: v.optional(v.string()),
      metadata__unassigned_duration: v.optional(v.string()),
      metadata__unassigned_duration__gt: v.optional(v.string()),
      metadata__unassigned_duration__gte: v.optional(v.string()),
      metadata__unassigned_duration__lt: v.optional(v.string()),
      metadata__unassigned_duration__lte: v.optional(v.string()),
      'metafields__namespace:key': v.optional(v.string()),
      order: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      order__auto_assign: v.optional(v.string()),
      order__created_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      order__created_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      order__created_at__gt: v.optional(v.string()),
      order__created_at__gt_or_isnull: v.optional(v.string()),
      order__created_at__gte: v.optional(v.string()),
      order__created_at__gte_or_isnull: v.optional(v.string()),
      order__created_at__lt: v.optional(v.string()),
      order__created_at__lt_or_isnull: v.optional(v.string()),
      order__created_at__lte: v.optional(v.string()),
      order__created_at__lte_or_isnull: v.optional(v.string()),
      order__created_by: v.optional(v.string()),
      order__created_by__in: v.optional(v.string()),
      order__created_by__isnull: v.optional(v.string()),
      order__external_id: v.optional(v.string()),
      order__external_id__icontains: v.optional(v.string()),
      order__external_id__in: v.optional(v.string()),
      order__external_id__iregex: v.optional(v.string()),
      order__external_id__isnull: v.optional(v.string()),
      order__external_id__istartswith: v.optional(v.string()),
      order__external_id__search: v.optional(v.string()),
      order__in: v.optional(v.string()),
      order__orderer: v.optional(v.string()),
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
      order__reference: v.optional(v.string()),
      order__reference__icontains: v.optional(v.string()),
      order__reference__in: v.optional(v.string()),
      order__reference__iregex: v.optional(v.string()),
      order__reference__istartswith: v.optional(v.string()),
      order__reference__search: v.optional(v.string()),
      order_id: v.optional(v.string()),
      order_id__in: v.optional(v.string()),
      order_id__isnull: v.optional(v.string()),
      orderer: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      orderer__id: v.optional(v.string()),
      orderer__id__in: v.optional(v.string()),
      orderer__id__isnull: v.optional(v.string()),
      orderer__in: v.optional(v.string()),
      orderer__name: v.optional(v.string()),
      orderer__name__icontains: v.optional(v.string()),
      orderer_id: v.optional(v.string()),
      orderer_id__in: v.optional(v.string()),
      orderer_id__isnull: v.optional(v.string()),
      ordering: v.optional(v.string()),
      owner_id: v.optional(v.string()),
      owner_id__in: v.optional(v.string()),
      owner_id__isnull: v.optional(v.string()),
      page_size: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      position__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      position__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      position__gt: v.optional(v.string()),
      position__gt_or_isnull: v.optional(v.string()),
      position__gte: v.optional(v.string()),
      position__gte_or_isnull: v.optional(v.string()),
      position__lt: v.optional(v.string()),
      position__lt_or_isnull: v.optional(v.string()),
      position__lte: v.optional(v.string()),
      position__lte_or_isnull: v.optional(v.string()),
      previous_assignees__contained_by: v.optional(v.string()),
      previous_assignees__contains: v.optional(v.string()),
      previous_assignees__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      previous_assignees__overlap: v.optional(v.string()),
      priority: v.optional(v.string()),
      priority__gt: v.optional(v.string()),
      priority__gte: v.optional(v.string()),
      priority__in: v.optional(v.string()),
      priority__lt: v.optional(v.string()),
      priority__lte: v.optional(v.string()),
      receiver: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      receiver__in: v.optional(v.string()),
      receiver_id: v.optional(v.string()),
      receiver_id__in: v.optional(v.string()),
      receiver_id__isnull: v.optional(v.string()),
      reference: v.optional(v.string()),
      reference__icontains: v.optional(v.string()),
      reference__in: v.optional(v.string()),
      reference__iregex: v.optional(v.string()),
      reference__istartswith: v.optional(v.string()),
      reference__search: v.optional(v.string()),
      route: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      route__in: v.optional(v.string()),
      route_id: v.optional(v.string()),
      route_id__in: v.optional(v.string()),
      route_id__isnull: v.optional(v.string()),
      scheduled_time__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduled_time__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      scheduled_time__gt: v.optional(v.string()),
      scheduled_time__gt_or_isnull: v.optional(v.string()),
      scheduled_time__gte: v.optional(v.string()),
      scheduled_time__gte_or_isnull: v.optional(v.string()),
      scheduled_time__lt: v.optional(v.string()),
      scheduled_time__lt_or_isnull: v.optional(v.string()),
      scheduled_time__lte: v.optional(v.string()),
      scheduled_time__lte_or_isnull: v.optional(v.string()),
      search: v.optional(v.string()),
      size__contained_by: v.optional(v.string()),
      size__contains: v.optional(v.string()),
      size__isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      size__overlap: v.optional(v.string()),
      state: v.optional(
        v.picklist([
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
      state__in: v.optional(v.string()),
      state__in_or_isnull: v.optional(v.string()),
      state__not_in: v.optional(v.string()),
      state__not_in_or_isnull: v.optional(v.string()),
      task_import: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      ),
      task_import__in: v.optional(v.string()),
      unassignee_id: v.optional(v.string()),
      unassignee_id__in: v.optional(v.string()),
      unassignee_id__isnull: v.optional(v.string()),
      updated_at__date: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__date_or_isnull: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      updated_at__gt: v.optional(v.string()),
      updated_at__gt_or_isnull: v.optional(v.string()),
      updated_at__gte: v.optional(v.string()),
      updated_at__gte_or_isnull: v.optional(v.string()),
      updated_at__lt: v.optional(v.string()),
      updated_at__lt_or_isnull: v.optional(v.string()),
      updated_at__lte: v.optional(v.string()),
      updated_at__lte_or_isnull: v.optional(v.string()),
      updated_at_delay_latest: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasks = os
  .route({ method: 'POST', path: '/tasks/', tags: ['tasks'], successStatus: 201 })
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
      position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksReorder = os
  .route({ method: 'POST', path: '/tasks/reorder/', tags: ['tasks'] })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksReposition = os
  .route({ method: 'POST', path: '/tasks/reposition/', tags: ['tasks'] })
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
      position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksId = os
  .route({ method: 'GET', path: '/tasks/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putTasksId = os
  .route({ method: 'PUT', path: '/tasks/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchTasksId = os
  .route({ method: 'PATCH', path: '/tasks/{id}/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      position: v.optional(v.nullable(v.pipe(v.number(), v.minValue(0), v.maxValue(253402300799)))),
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
          v.array(v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647))),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdAccept = os
  .route({ method: 'POST', path: '/tasks/{id}/accept/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdAccountChange = os
  .route({ method: 'POST', path: '/tasks/{id}/account_change/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdActivate = os
  .route({ method: 'POST', path: '/tasks/{id}/activate/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdAssign = os
  .route({ method: 'POST', path: '/tasks/{id}/assign/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      assignee: v.pipe(v.string(), v.url()),
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdCancel = os
  .route({ method: 'POST', path: '/tasks/{id}/cancel/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdComplete = os
  .route({ method: 'POST', path: '/tasks/{id}/complete/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksIdDocuments = os
  .route({ method: 'GET', path: '/tasks/{id}/documents/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksIdEvents = os
  .route({ method: 'GET', path: '/tasks/{id}/events/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdFail = os
  .route({ method: 'POST', path: '/tasks/{id}/fail/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdReject = os
  .route({ method: 'POST', path: '/tasks/{id}/reject/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTasksIdSignatures = os
  .route({ method: 'GET', path: '/tasks/{id}/signatures/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdTransit = os
  .route({ method: 'POST', path: '/tasks/{id}/transit/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdUnaccept = os
  .route({ method: 'POST', path: '/tasks/{id}/unaccept/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postTasksIdUnassign = os
  .route({ method: 'POST', path: '/tasks/{id}/unassign/', tags: ['tasks'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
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
      location: v.optional(v.nullable(LocationSchema)),
      notes: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
