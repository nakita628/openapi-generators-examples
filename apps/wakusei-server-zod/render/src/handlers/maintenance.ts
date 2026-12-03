import { os } from '@orpc/server'
import * as z from 'zod'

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
    z.object({
      resourceId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .string()
                .meta({
                  description:
                    'The Id of a resource that can undergo maintenance (Id of a service, a Postgres instance, or a Redis instance)',
                }),
            ),
          ),
        )
        .exactOptional(),
      ownerId: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      state: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z.enum([
              'scheduled',
              'in_progress',
              'user_fix_required',
              'cancelled',
              'succeeded',
              'failed',
            ]),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(Paths1maintenance1MaintenanceRunIDGetResponses200ContentApplication1jsonSchema))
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
  .input(
    z.object({
      maintenanceRunID: z
        .string()
        .regex(/^mrn-[0-9a-z]{20}$/)
        .meta({ examples: ['mrn-cph1rs3idesc73a2b2mg'] }),
    }),
  )
  .output(
    z.object({
      id: Paths1maintenance1MaintenanceRunIDGetParameters0Schema,
      type: z.string(),
      scheduledAt: z.iso.datetime({ offset: true }),
      pendingMaintenanceBy: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'If present, the maintenance run cannot be scheduled for later than this date-time.',
        })
        .exactOptional(),
      state: z.lazy(() => Paths1maintenanceGetParameters2SchemaItems),
      resourceId: z.lazy(() => Paths1maintenanceGetParameters0SchemaItems),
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
    z.object({
      scheduledAt: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'The date-time at which the maintenance is scheduled to start. This must be before the pendingMaintenanceBy date-time.',
        })
        .exactOptional(),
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
