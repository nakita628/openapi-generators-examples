import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AssigneeProximityEnumSchema,
  BlankEnumSchema,
  EventEnumSchema,
  MethodEnumSchema,
  NotificationSchema,
  NullEnumSchema,
  PaginatedNotificationListSchema,
  RecipientEnumSchema,
  TaskStateEnumSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotifications: t.procedure
    .input(
      v.partial(
        v.object({
          account: v.string(),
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
          event: v.picklist([
            'create',
            'assign',
            'unassign',
            'reject',
            'accept',
            'unaccept',
            'transit',
            'activate',
            'complete',
            'fail',
            'cancel',
            'assignee_near',
            'assignee_away',
            'updated',
          ]),
          format: v.picklist(['json', 'xlsx']),
          ordering: v.string(),
          page_size: v.pipe(v.number(), v.integer()),
          recipient: v.picklist(['account', 'assignee', 'orderer', 'contact', 'client']),
          search: v.string(),
          sent_at__date: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sent_at__date_or_isnull: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          sent_at__gt: v.string(),
          sent_at__gt_or_isnull: v.string(),
          sent_at__gte: v.string(),
          sent_at__gte_or_isnull: v.string(),
          sent_at__lt: v.string(),
          sent_at__lt_or_isnull: v.string(),
          sent_at__lte: v.string(),
          sent_at__lte_or_isnull: v.string(),
          task: v.string(),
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
          via_app: v.string(),
          via_email: v.string(),
          via_sms: v.string(),
        }),
      ),
    )
    .output(PaginatedNotificationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotifications: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        add_tracking_link: v.optional(v.boolean()),
        assignee_proximity: v.optional(
          v.nullable(v.union([AssigneeProximityEnumSchema, BlankEnumSchema, NullEnumSchema])),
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
        emails: v.optional(v.nullable(v.array(v.pipe(v.string(), v.email())))),
        event: v.optional(v.nullable(v.union([EventEnumSchema, BlankEnumSchema, NullEnumSchema]))),
        id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
        message: v.optional(v.string()),
        method: v.pipe(MethodEnumSchema, v.metadata({ readOnly: true })),
        phones: v.optional(v.array(v.pipe(v.string(), v.maxCodePoints(128)))),
        recipient: v.optional(
          v.nullable(v.union([RecipientEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        sent_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        sms_count: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ readOnly: true })),
        state: v.optional(
          v.nullable(v.union([TaskStateEnumSchema, BlankEnumSchema, NullEnumSchema])),
        ),
        task: v.pipe(v.string(), v.url()),
        template: v.optional(v.nullable(v.pipe(v.string(), v.url()))),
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
        via_app: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        via_email: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
        via_sms: v.pipe(v.boolean(), v.metadata({ readOnly: true })),
      }),
    )
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsId: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['json', 'xlsx'])),
        id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
