import { os } from '@orpc/server'
import * as v from 'valibot'

export const getTaskAddressFeatures = os
  .route({ method: 'GET', path: '/task_address_features/', tags: ['task_address_features'] })
  .input(
    v.object({
      account: v.optional(v.string()),
      assignee: v.optional(v.string()),
      category: v.optional(v.picklist(['assignment', 'pick_up', 'drop_off', 'warehouse'])),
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
      format: v.optional(v.picklist(['json', 'xlsx'])),
      owner: v.optional(v.string()),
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
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getTaskAddressFeaturesId = os
  .route({ method: 'GET', path: '/task_address_features/{id}/', tags: ['task_address_features'] })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      format: v.optional(v.picklist(['json', 'xlsx'])),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
