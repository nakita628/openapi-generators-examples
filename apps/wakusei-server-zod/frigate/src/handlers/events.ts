import { os } from '@orpc/server'
import * as z from 'zod'
import {
  EventCreateResponseSchema,
  EventMultiDeleteResponseSchema,
  EventResponseSchema,
  EventUploadPlusResponseSchema,
  EventsDeleteBodySchema,
  ExtensionSchema,
  GenericResponseSchema,
  RegenerateDescriptionEnumSchema,
} from '../components'

export const getEvents = os
  .route({
    method: 'GET',
    path: '/events',
    tags: ['Events'],
    summary: 'Get events',
    description: '**Access:** Any authenticated user.\n\nReturns a list of events.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      camera: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      cameras: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      label: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      labels: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      sub_label: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      sub_labels: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      attributes: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      zone: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      zones: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(100)
            .nullable(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(0)
            .nullable(),
        )
        .exactOptional(),
      after: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      before: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      time_range: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('00:00,24:00')
        .exactOptional(),
      has_clip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      has_snapshot: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      in_progress: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      include_thumbnails: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(1)
            .nullable(),
        )
        .exactOptional(),
      min_score: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      max_score: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      min_speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      max_speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      recognized_license_plate: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      is_submitted: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      min_length: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      max_length: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      event_id: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      sort: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      timezone: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('UTC')
        .exactOptional(),
    }),
  )
  .output(z.array(EventResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsExplore = os
  .route({
    method: 'GET',
    path: '/events/explore',
    tags: ['Events'],
    summary: 'Get summary of objects',
    description:
      '**Access:** Any authenticated user.\n\nGets a summary of objects from the database.\n    Returns a list of objects with a max of `limit` objects for each label.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
    }),
  )
  .output(z.array(EventResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsSearch = os
  .route({
    method: 'GET',
    path: '/events/search',
    tags: ['Events'],
    summary: 'Search events',
    description:
      '**Access:** Any authenticated user.\n\nSearches for events in the database.\n    Returns a list of events.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      query: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      event_id: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
      search_type: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('thumbnail')
        .exactOptional(),
      include_thumbnails: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(1)
            .nullable(),
        )
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(50)
            .nullable(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(0),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default(0)
            .nullable(),
        )
        .exactOptional(),
      cameras: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      labels: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      sub_labels: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      attributes: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      zones: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      after: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      before: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      time_range: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('00:00,24:00')
        .exactOptional(),
      has_clip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .nullable(),
        )
        .exactOptional(),
      has_snapshot: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .nullable(),
        )
        .exactOptional(),
      is_submitted: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .nullable(),
        )
        .exactOptional(),
      timezone: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('UTC')
        .exactOptional(),
      min_score: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      max_score: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      min_speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      max_speed: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      recognized_license_plate: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('all')
        .exactOptional(),
      sort: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsSummary = os
  .route({
    method: 'GET',
    path: '/events/summary',
    tags: ['Events'],
    summary: 'Events Summary',
    description: '**Access:** Any authenticated user.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      timezone: z
        .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
        .default('UTC')
        .exactOptional(),
      has_clip: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      has_snapshot: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventId = os
  .route({
    method: 'GET',
    path: '/events/{event_id}',
    tags: ['Events'],
    summary: 'Get event by id',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nGets an event by its id.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string() }))
  .output(EventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsEventId = os
  .route({
    method: 'DELETE',
    path: '/events/{event_id}',
    tags: ['Events'],
    summary: 'Delete event',
    description:
      '**Access:** Admin role required.\n\nDeletes an event from the database.\n    Returns a success message or an error if the event is not found.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventIdPlus = os
  .route({
    method: 'POST',
    path: '/events/{event_id}/plus',
    tags: ['Events'],
    summary: 'Send event to Frigate+',
    description:
      '**Access:** Admin role required.\n\nSends an event to Frigate+.\n    Returns a success message or an error if the event is not found.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string(), include_annotation: z.int().default(1).exactOptional() }))
  .output(EventUploadPlusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEventIdFalsePositive = os
  .route({
    method: 'PUT',
    path: '/events/{event_id}/false_positive',
    tags: ['Events'],
    summary: 'Submit false positive to Frigate+',
    description:
      '**Access:** Admin role required.\n\nSubmit an event as a false positive to Frigate+.\n    This endpoint is the same as the standard Frigate+ submission endpoint,\n    but is specifically for marking an event as a false positive.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string() }))
  .output(EventUploadPlusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventIdSubLabel = os
  .route({
    method: 'POST',
    path: '/events/{event_id}/sub_label',
    tags: ['Events'],
    summary: 'Set event sub label',
    description:
      "**Access:** Admin role required.\n\nSets an event's sub label.\n    Returns a success message or an error if the event is not found.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      subLabel: z.string().max(100),
      subLabelScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
      camera: z.union([z.string(), z.null()]).exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventIdRecognizedLicensePlate = os
  .route({
    method: 'POST',
    path: '/events/{event_id}/recognized_license_plate',
    tags: ['Events'],
    summary: 'Set event license plate',
    description:
      "**Access:** Admin role required.\n\nSets an event's license plate.\n    Returns a success message or an error if the event is not found.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      recognizedLicensePlate: z.string().max(100),
      recognizedLicensePlateScore: z.union([z.number().gt(0).max(1), z.null()]).exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventIdAttributes = os
  .route({
    method: 'POST',
    path: '/events/{event_id}/attributes',
    tags: ['Events'],
    summary: 'Set custom classification attributes',
    description:
      "**Access:** Admin role required.\n\nSets an event's custom classification attributes for all attribute-type models that apply to the event's object type.",
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string(), attributes: z.array(z.string()).exactOptional() }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsEventIdDescription = os
  .route({
    method: 'POST',
    path: '/events/{event_id}/description',
    tags: ['Events'],
    summary: 'Set event description',
    description:
      "**Access:** Admin role required.\n\nSets an event's description.\n    Returns a success message or an error if the event is not found.",
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string(), description: z.union([z.string(), z.null()]) }))
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEventIdDescriptionRegenerate = os
  .route({
    method: 'PUT',
    path: '/events/{event_id}/description/regenerate',
    tags: ['Events'],
    summary: 'Regenerate event description',
    description:
      "**Access:** Admin role required.\n\nRegenerates an event's description.\n    Returns a success message or an error if the event is not found.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      source: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              RegenerateDescriptionEnumSchema,
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .default('thumbnails')
            .nullable(),
        )
        .exactOptional(),
      force: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .default(false)
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEvents = os
  .route({
    method: 'DELETE',
    path: '/events/',
    tags: ['Events'],
    summary: 'Delete events',
    description:
      '**Access:** Admin role required.\n\nDeletes a list of events from the database.\n    Returns a success message or an error if the events are not found.',
    successDescription: 'Successful Response',
  })
  .input(EventsDeleteBodySchema)
  .output(EventMultiDeleteResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsCameraNameLabelCreate = os
  .route({
    method: 'POST',
    path: '/events/{camera_name}/{label}/create',
    tags: ['Events'],
    summary: 'Create manual event',
    description:
      "**Access:** Admin role required.\n\nCreates a manual event in the database.\n    Returns a success message or an error if the event is not found.\n    NOTES:\n    - Creating a manual event does not trigger an update to /events MQTT topic.\n    - If a duration is set to null, the event will need to be ended manually by calling /events/{event_id}/end.\n    - The review item is an alert unless the label is listed in the camera's review -> detections -> labels config.",
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      camera_name: z.string(),
      label: z.string(),
      sub_label: z.union([z.string(), z.null()]).exactOptional(),
      score: z.union([z.number(), z.null()]).default(0).exactOptional(),
      duration: z.union([z.int(), z.null()]).default(30).exactOptional(),
      include_recording: z.union([z.boolean(), z.null()]).default(true).exactOptional(),
      draw: z.union([z.any(), z.null()]).default({}).exactOptional(),
      pre_capture: z.union([z.int(), z.null()]).exactOptional(),
    }),
  )
  .output(EventCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putEventsEventIdEnd = os
  .route({
    method: 'PUT',
    path: '/events/{event_id}/end',
    tags: ['Events'],
    summary: 'End manual event',
    description:
      '**Access:** Admin role required.\n\nEnds a manual event.\n    Returns a success message or an error if the event is not found.\n    NOTE: This should only be used for manual events.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({ event_id: z.string(), end_time: z.union([z.number(), z.null()]).exactOptional() }),
  )
  .output(GenericResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdSnapshotJpg = os
  .route({
    method: 'GET',
    path: '/events/{event_id}/snapshot.jpg',
    tags: ['Media'],
    summary: 'Event Snapshot',
    description:
      '**Access:** Authenticated user with access to the referenced camera.\n\nReturns a snapshot image for the specified object id.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      download: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([z.stringbool(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
            .default(false)
            .nullable(),
        )
        .exactOptional(),
      timestamp: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      bbox: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      crop: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      height: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
      quality: z
        .preprocess(
          (val) => (val === 'null' ? null : val),
          z
            .union([
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
              z.preprocess((val) => (val === 'null' ? null : val), z.null()),
            ])
            .nullable(),
        )
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdThumbnailExtension = os
  .route({
    method: 'GET',
    path: '/events/{event_id}/thumbnail.{extension}',
    tags: ['Media'],
    summary: 'Event Thumbnail',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      extension: ExtensionSchema,
      max_cache_age: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(2592000)
        .meta({ description: 'Max cache age in seconds. Default 30 days in seconds.' })
        .exactOptional(),
      format: z.enum(['ios', 'android']).default('ios').exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdSnapshotCleanWebp = os
  .route({
    method: 'GET',
    path: '/events/{event_id}/snapshot-clean.webp',
    tags: ['Media'],
    summary: 'Event Snapshot Clean',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({ event_id: z.string(), download: z.stringbool().default(false).exactOptional() }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdClipMp4 = os
  .route({
    method: 'GET',
    path: '/events/{event_id}/clip.mp4',
    tags: ['Media'],
    summary: 'Event Clip',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(
    z.object({
      event_id: z.string(),
      padding: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .meta({ description: 'Padding to apply to clip.' })
        .exactOptional(),
    }),
  )
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsEventIdPreviewGif = os
  .route({
    method: 'GET',
    path: '/events/{event_id}/preview.gif',
    tags: ['Media'],
    summary: 'Event Preview',
    description: '**Access:** Authenticated user with access to the referenced camera.',
    successDescription: 'Successful Response',
  })
  .input(z.object({ event_id: z.string() }))
  .output(z.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
