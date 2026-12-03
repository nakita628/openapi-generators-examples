import { os } from '@orpc/server'
import * as v from 'valibot'
import { BlankEnumSchema, TimezoneEnumSchema } from '../components'

export const getDevices = os
  .route({ method: 'GET', path: '/devices/', tags: ['devices'] })
  .input(
    v.object({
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
      search: v.optional(v.string()),
      user: v.optional(v.string()),
      user__account_roles__account: v.optional(v.string()),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevices = os
  .route({ method: 'POST', path: '/devices/', tags: ['devices'], successStatus: 201 })
  .input(
    v.object({
      format: v.optional(v.picklist(['json', 'xlsx'])),
      battery_level: v.optional(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      ),
      brand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      build_number: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      created_at: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      device_country: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(2)))),
      device_id: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      device_locale: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      free_disk_storage: v.optional(
        v.nullable(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775808n),
          ),
        ),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
      ios_app_tracking_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      is_charging: v.optional(v.nullable(v.boolean())),
      location_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      manufacturer: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      model: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      motion_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      notification_permission: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      readable_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      system_name: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      system_version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
      timezone: v.optional(v.union([TimezoneEnumSchema, BlankEnumSchema])),
      url: v.pipe(v.pipe(v.string(), v.url()), v.metadata({ readOnly: true })),
      user: v.pipe(v.string(), v.url()),
      version: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(100)))),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesId = os
  .route({ method: 'GET', path: '/devices/{id}/', tags: ['devices'] })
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
