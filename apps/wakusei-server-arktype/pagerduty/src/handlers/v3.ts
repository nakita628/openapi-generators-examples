import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  AuditRecordResponseSchemaSchema,
  CreateScheduleRequestSchema,
  CustomShiftSchema,
  EventAssignmentStrategySchema,
  EventResponseSchema,
  EventSchema,
  OverrideShiftSchema,
  RotationResponseSchema,
  RotationSchema,
  ScheduleResponseSchema,
  ShiftMemberSchema,
  V3ScheduleReferenceSchema,
  ZonedDateTimeSchema,
} from '../components'

export const getV3Schedules = os
  .route({
    method: 'GET',
    path: '/v3/schedules',
    tags: ['Schedules_v3'],
    summary: 'List schedules',
    description:
      "<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a paginated list of schedule references. Returns lightweight\nobjects without embedded rotations or events.\n\nEach result is filtered by the caller's read permission; schedules the\ncaller cannot read are silently excluded.\n",
    successDescription: 'Schedules retrieved successfully',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'query?': type('string'),
      'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'team_ids[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'user_id?': type('string'),
    }),
  )
  .output(
    type({
      schedules: type(V3ScheduleReferenceSchema).array(),
      'limit?': 'number.integer',
      'offset?': 'number.integer',
      'more?': type('boolean').describe('Whether additional results exist beyond this page'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3Schedules = os
  .route({
    method: 'POST',
    path: '/v3/schedules',
    tags: ['Schedules_v3'],
    summary: 'Create a schedule',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new on-call schedule with basic metadata. Rotations and events\nmust be added via separate API calls after creation.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted in the request body and will result in a 400 error.\n',
    successStatus: 201,
    successDescription: 'Schedule created successfully',
  })
  .input(CreateScheduleRequestSchema)
  .output(ScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesId = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}',
    tags: ['Schedules_v3'],
    summary: 'Get a schedule',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a schedule by ID including rotations and events. Optionally\ninclude the computed final schedule for a time range.\n\nUse `include[]=final_schedule` to get computed on-call assignments.\nUse `since` and `until` to specify the time range.\n',
    successDescription: 'Schedule retrieved successfully',
  })
  .input(
    type({
      id: type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'time_zone?': type('string'),
      'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include[]?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'final_schedule' | 'users'").array(),
      ),
    }),
  )
  .output(ScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3SchedulesId = os
  .route({
    method: 'PUT',
    path: '/v3/schedules/{id}',
    tags: ['Schedules_v3'],
    summary: 'Update a schedule',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate schedule metadata (name, description, time zone). `time_zone`\nis required; `name` and `description` are optional and keep their\ncurrent values when omitted.\n\nTo modify rotations or events, use their respective endpoints.\n\n**Rejected fields:** `rotations` and `escalation_policies` are not\naccepted and will result in a 400 error.\n',
    successDescription: 'Schedule updated successfully',
  })
  .input(
    type({
      id: type('string'),
      schedule: type({
        'name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
        time_zone: 'string',
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
        ),
        'teams?': type(type({ id: 'string', type: "'team_reference'" }))
          .array()
          .describe('Teams to associate with this schedule'),
      }).describe(
        '`time_zone` is required. `name` and `description` are\noptional; an omitted field keeps its current value.\n',
      ),
    }),
  )
  .output(ScheduleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SchedulesId = os
  .route({
    method: 'DELETE',
    path: '/v3/schedules/{id}',
    tags: ['Schedules_v3'],
    summary: 'Delete a schedule',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a schedule and all associated rotations and events.\n\nIf the schedule is referenced by an active escalation policy, the\ndeletion will be rejected.\n',
    successStatus: 204,
    successDescription: 'Schedule deleted successfully',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdAuditRecords = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/audit/records',
    tags: ['Schedules_v3'],
    summary: 'List audit records for a schedule',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nThe returned records are sorted by the `execution_time` from newest to oldest.\n\nSee [`Cursor-based pagination`](https://developer.pagerduty.com/docs/rest-api-v2/pagination/) for instructions on how to paginate through the result set.\n\nFor more information see the [Audit API Document](https://developer.pagerduty.com/docs/rest-api-v2/audit-records-api/).\n\nScoped OAuth requires: `audit_records.read`\n',
    successDescription: 'Records matching the query criteria.',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': type('string'),
      'since?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'until?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    }),
  )
  .output(AuditRecordResponseSchemaSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdCustomShifts = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/custom_shifts',
    tags: ['Schedules_v3'],
    summary: 'List custom shifts',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve custom shifts for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every custom shift that overlaps the window.\n',
    successDescription: 'Custom shifts retrieved successfully',
  })
  .input(
    type({
      id: type('string'),
      since: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      until: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'time_zone?': type('string'),
      'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ custom_shifts: type(CustomShiftSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SchedulesIdCustomShifts = os
  .route({
    method: 'POST',
    path: '/v3/schedules/{id}/custom_shifts',
    tags: ['Schedules_v3'],
    summary: 'Create custom shifts',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more custom shifts for a schedule. Custom shifts are\nad-hoc one-off coverage periods that exist outside of rotation events.\n\nEach custom shift requires exactly one assignment.\n',
    successStatus: 201,
    successDescription: 'Custom shifts created successfully',
  })
  .input(
    type({
      id: type('string'),
      custom_shifts: type(
        type(
          type({
            type: "'custom_shift'",
            start_time: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            end_time: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            assignments: type(
              type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
            ).and(type('unknown[] == 1')),
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    }),
  )
  .output(type({ custom_shifts: type(CustomShiftSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdCustomShiftsCustomShiftId = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
    tags: ['Schedules_v3'],
    summary: 'Get a custom shift',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single custom shift by ID.\n',
    successDescription: 'Custom shift retrieved successfully',
  })
  .input(type({ id: type('string'), custom_shift_id: type('string') }))
  .output(type({ custom_shift: CustomShiftSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3SchedulesIdCustomShiftsCustomShiftId = os
  .route({
    method: 'PUT',
    path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
    tags: ['Schedules_v3'],
    summary: 'Update a custom shift',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing custom shift.\n\nIf the shift has already started, only `end_time` can be modified.\n',
    successDescription: 'Custom shift updated successfully',
  })
  .input(
    type({
      id: type('string'),
      custom_shift_id: type('string'),
      custom_shift: type({
        type: "'custom_shift'",
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        assignments: type(
          type(type({ type: "'shift_assignment'", member: ShiftMemberSchema })).array(),
        ).and(type('unknown[] == 1')),
      }).describe(
        'The request replaces the full custom shift. Send every required\nfield, even the fields that do not change.\n\nIf the shift has already started,\nonly `end_time` can be modified.\n',
      ),
    }),
  )
  .output(type({ custom_shift: CustomShiftSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SchedulesIdCustomShiftsCustomShiftId = os
  .route({
    method: 'DELETE',
    path: '/v3/schedules/{id}/custom_shifts/{custom_shift_id}',
    tags: ['Schedules_v3'],
    summary: 'Delete a custom shift',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a custom shift by ID. When the shift is not started, it deletes the shift entirely. If the shift is already started, it sets the end_time to now. It returns Bad Request when shift is already ended.\n',
    successStatus: 204,
    successDescription: 'Custom shift deleted successfully',
  })
  .input(type({ id: type('string'), custom_shift_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdOverrides = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/overrides',
    tags: ['Schedules_v3'],
    summary: 'List overrides',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve overrides for a schedule within a time range.\n\n**`since` and `until` are required.**\n\nReturns every override that overlaps the window.\n',
    successDescription: 'Overrides retrieved successfully',
  })
  .input(
    type({
      id: type('string'),
      since: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      until: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'time_zone?': type('string'),
      'overflow?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  )
  .output(type({ overrides: type(OverrideShiftSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SchedulesIdOverrides = os
  .route({
    method: 'POST',
    path: '/v3/schedules/{id}/overrides',
    tags: ['Schedules_v3'],
    summary: 'Create overrides',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate one or more overrides for a schedule. An override temporarily\nreplaces a scheduled on-call member with a different member for a\nspecific time period.\n\nEach override must reference either a `rotation_id` or a\n`custom_shift_id` (not both). The overriding member must belong to\nthe account.\n\n**Note:** The create response wraps the result in an `overrides` array.\nSingle-resource endpoints (get, update) wrap in `override` (singular).\n',
    successStatus: 201,
    successDescription: 'Overrides created successfully',
  })
  .input(
    type({
      id: type('string'),
      overrides: type(
        type(
          type({
            'type?': type("'override_shift'").describe('Optional.'),
            'rotation_id?': type('string').describe('Mutually exclusive with custom_shift_id'),
            'custom_shift_id?': type('string').describe('Mutually exclusive with rotation_id'),
            start_time: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ).describe(
              'Must be within one year from now. A value in the past is set\nto the current time.\n',
            ),
            end_time: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            overridden_member: ShiftMemberSchema,
            overriding_member: ShiftMemberSchema,
          }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    }),
  )
  .output(type({ overrides: type(OverrideShiftSchema).array() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdOverridesOverrideId = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/overrides/{override_id}',
    tags: ['Schedules_v3'],
    summary: 'Get an override',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a single override by ID.\n',
    successDescription: 'Override retrieved successfully',
  })
  .input(type({ id: type('string'), override_id: type('string') }))
  .output(type({ override: OverrideShiftSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3SchedulesIdOverridesOverrideId = os
  .route({
    method: 'PUT',
    path: '/v3/schedules/{id}/overrides/{override_id}',
    tags: ['Schedules_v3'],
    summary: 'Update an override',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing override.\n\nOnce the override has started, only `end_time` can be changed.\n',
    successDescription: 'Override updated successfully',
  })
  .input(
    type({
      id: type('string'),
      override_id: type('string'),
      override: type({
        type: "'override_shift'",
        start_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        end_time: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'overridden_member?': ShiftMemberSchema,
        overriding_member: ShiftMemberSchema,
      }),
    }),
  )
  .output(type({ override: OverrideShiftSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SchedulesIdOverridesOverrideId = os
  .route({
    method: 'DELETE',
    path: '/v3/schedules/{id}/overrides/{override_id}',
    tags: ['Schedules_v3'],
    summary: 'Delete an override',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an override by ID.\n',
    successStatus: 204,
    successDescription: 'Override deleted successfully',
  })
  .input(type({ id: type('string'), override_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdRotations = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/rotations',
    tags: ['Schedules_v3'],
    summary: 'List rotations',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all rotations for a schedule.\n',
    successDescription: 'Rotations retrieved successfully',
  })
  .input(
    type({
      id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      rotations: type(RotationSchema).array(),
      'limit?': 'number.integer',
      'offset?': 'number.integer',
      'more?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SchedulesIdRotations = os
  .route({
    method: 'POST',
    path: '/v3/schedules/{id}/rotations',
    tags: ['Schedules_v3'],
    summary: 'Create a rotation',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new empty rotation for a schedule. After creating a rotation,\nadd events to define the on-call pattern.\n\n**Note:** Rotations have no configuration of their own — all scheduling\nlogic (recurrence, assignment strategy, members) is specified on events.\nThe request body must be empty or `{}`.\n',
    successStatus: 201,
    successDescription: 'Rotation created successfully',
  })
  .input(type({ id: type('string') }))
  .output(RotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdRotationsRotationId = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/rotations/{rotation_id}',
    tags: ['Schedules_v3'],
    summary: 'Get a rotation',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a rotation by ID including all its events.\n',
    successDescription: 'Rotation retrieved successfully',
  })
  .input(type({ id: type('string'), rotation_id: type('string') }))
  .output(RotationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SchedulesIdRotationsRotationId = os
  .route({
    method: 'DELETE',
    path: '/v3/schedules/{id}/rotations/{rotation_id}',
    tags: ['Schedules_v3'],
    summary: 'Delete a rotation',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete a rotation and all its events.\n\nOn deletion, past events are preserved in the audit history, the current\nactive event is truncated to the deletion time, and future events are\nremoved.\n',
    successStatus: 204,
    successDescription: 'Rotation deleted successfully',
  })
  .input(type({ id: type('string'), rotation_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdRotationsRotationIdEvents = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/rotations/{rotation_id}/events',
    tags: ['Schedules_v3'],
    summary: 'List events',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve all events for a rotation, ordered by start time.\n',
    successDescription: 'Events retrieved successfully',
  })
  .input(
    type({
      id: type('string'),
      rotation_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(
    type({
      events: type(EventSchema).array(),
      'limit?': 'number.integer',
      'offset?': 'number.integer',
      'more?': 'boolean',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV3SchedulesIdRotationsRotationIdEvents = os
  .route({
    method: 'POST',
    path: '/v3/schedules/{id}/rotations/{rotation_id}/events',
    tags: ['Schedules_v3'],
    summary: 'Create an event',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nCreate a new event that defines when and how users are on-call within\na rotation.\n\n**Constraints:**\n- Maximum 5 events per rotation\n- Events within a rotation cannot overlap\n- `effective_since` must be in the future (past values are clamped to now)\n- All users referenced in `assignment_strategy.members` must exist and\n  belong to the account\n',
    successStatus: 201,
    successDescription: 'Event created successfully',
  })
  .input(
    type({
      id: type('string'),
      rotation_id: type('string'),
      event: type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        start_time: ZonedDateTimeSchema,
        end_time: ZonedDateTimeSchema,
        effective_since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'When this event starts producing shifts. Values in the past are\nclamped to the current time. Can be at most 12 months in the\nfuture.\n',
        ),
        'effective_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe('When this event stops producing shifts. Omit or null for indefinite.'),
        recurrence: type('string[]').describe(
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
        ),
        assignment_strategy: EventAssignmentStrategySchema,
      }),
    }),
  )
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV3SchedulesIdRotationsRotationIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
    tags: ['Schedules_v3'],
    summary: 'Get an event',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nRetrieve a specific event by ID.\n',
    successDescription: 'Event retrieved successfully',
  })
  .input(type({ id: type('string'), rotation_id: type('string'), event_id: type('string') }))
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV3SchedulesIdRotationsRotationIdEventsEventId = os
  .route({
    method: 'PUT',
    path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
    tags: ['Schedules_v3'],
    summary: 'Update an event',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nUpdate an existing event.\n\n**Restrictions based on event timing:**\n- **Past events** (effective_until in the past): Cannot be modified\n- **Active events** (currently producing shifts): Can only update\n  `effective_until`\n- **Future events** (effective_since in the future): All fields can\n  be updated\n',
    successDescription: 'Event updated successfully',
  })
  .input(
    type({
      id: type('string'),
      rotation_id: type('string'),
      event_id: type('string'),
      event: type({
        name: type('string').narrow(
          (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
        ),
        start_time: ZonedDateTimeSchema,
        end_time: ZonedDateTimeSchema,
        effective_since: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Can be at most 12 months in the future.\n'),
        'effective_until?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        recurrence: type('string[]').describe(
          'RFC 5545 recurrence rules. Must be an array containing exactly\none RRULE, zero or more EXDATE, and zero or more RDATE.\n\nThe RRULE can repeat at most once per hour.\n\n**UI editor constraints:** The shift-based schedule editor can\nonly load an event when the RRULE satisfies all of the following:\n1. A `FREQ` parameter is present.\n2. `FREQ` is one of `WEEKLY`, `DAILY`, `MONTHLY`, or `HOURLY`.\n3. All `BYDAY` values are standard two-letter day codes\n   (`MO`, `TU`, `WE`, `TH`, `FR`, `SA`, `SU`).\n\nEvents that violate any condition display a\n"can\'t be edited in the UI" modal and must be managed via the API.\n',
        ),
        assignment_strategy: EventAssignmentStrategySchema,
      }),
    }),
  )
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV3SchedulesIdRotationsRotationIdEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/v3/schedules/{id}/rotations/{rotation_id}/events/{event_id}',
    tags: ['Schedules_v3'],
    summary: 'Delete an event',
    description:
      '<!-- theme: info -->\n\n> **Important note:** Shift-based schedules use the V3 API and are not compatible with V2 automations. **To create automations for Shift-Based Schedules, you need to:**\n>\n> 1. **Update your automations** to use the V3 API for all new shift-based schedules\n> 2. **Keep the V2 endpoint** for your existing schedules\n>\n> An upgrade tool for existing schedules is coming soon; your legacy schedules will keep working in the meantime. [Learn more](https://support.pagerduty.com/main/docs/shift-based-schedules-api-upgrade-examples).\n\nDelete an event from a rotation.\n',
    successStatus: 204,
    successDescription: 'Event deleted successfully',
  })
  .input(type({ id: type('string'), rotation_id: type('string'), event_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
