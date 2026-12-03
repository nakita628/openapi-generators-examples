import { os } from '@orpc/server'
import { type } from 'arktype'

export const getMaintenance = os
  .route({
    method: 'GET',
    path: '/maintenance',
    tags: ['Maintenance'],
    summary: 'List maintenance runs',
    description: 'List scheduled and/or recent maintenance runs for specified resources.\n',
    successDescription: 'Successful response',
  })
  .input(
    type({
      'resourceId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').describe(
              'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
            ),
          ).array(),
        ),
      ),
      'ownerId?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'state?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'scheduled' | 'in_progress' | 'user_fix_required' | 'cancelled' | 'succeeded' | 'failed'",
        ).array(),
      ),
    }),
  )
  .output(
    type(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMaintenanceMaintenanceRunID = os
  .route({
    method: 'GET',
    path: '/maintenance/{maintenanceRunID}',
    tags: ['Maintenance'],
    summary: 'Retrieve maintenance run',
    description: 'Retrieve the maintenance run with the provided ID.',
    successDescription: 'Successful response',
  })
  .input(type({ maintenanceRunID: type('string').and(/^mrn-[0-9a-z]{20}$/) }))
  .output(
    type({
      id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
      type: 'string',
      scheduledAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'pendingMaintenanceBy?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'If present, the maintenance run cannot be scheduled for later than this date-time.',
      ),
      state: Paths1maintenanceGetParameters2SchemaItems,
      resourceId: Paths1maintenanceGetParameters0SchemaItems,
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchMaintenanceMaintenanceRunID = os
  .route({
    method: 'PATCH',
    path: '/maintenance/{maintenanceRunID}',
    tags: ['Maintenance'],
    summary: 'Update maintenance run',
    description:
      "Update the maintenance run with the provided ID.\n\nUpdates from this endpoint are asynchronous. To check your update's status, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n",
    successStatus: 202,
    successDescription: 'Maintenance run updated',
  })
  .input(
    type({
      'scheduledAt?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMaintenanceMaintenanceRunIDTrigger = os
  .route({
    method: 'POST',
    path: '/maintenance/{maintenanceRunID}/trigger',
    tags: ['Maintenance'],
    summary: 'Trigger maintenance run',
    description:
      "Trigger the scheduled maintenance run with the provided ID.\n\nTriggering maintenance is asynchronous. To check whether maintenance has started, use the [Retrieve maintenance run](https://api-docs.render.com/reference/retrieve-maintenance) endpoint.\n\nAs maintenance progresses, the run's `state` will change from `scheduled` to other values, such as `in_progress` and `succeeded`.\n",
    successStatus: 202,
    successDescription: 'Maintenance run triggered',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })
