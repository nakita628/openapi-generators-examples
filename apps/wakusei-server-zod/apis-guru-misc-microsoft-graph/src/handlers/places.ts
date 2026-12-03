import { os } from '@orpc/server'
import * as z from 'zod'
import { MicrosoftGraphPlaceSchema } from '../components'

export const getPlaces = os
  .route({
    method: 'GET',
    path: '/places',
    tags: ['places.place'],
    summary: 'Get place',
    description:
      'Get the properties and relationships of a place object specified by either its ID or email address. The **place** object can be one of the following types: Both **room** and **roomList** are derived from the place object.',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'address',
                  'address desc',
                  'displayName',
                  'displayName desc',
                  'geoCoordinates',
                  'geoCoordinates desc',
                  'phone',
                  'phone desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPlaces = os
  .route({
    method: 'POST',
    path: '/places',
    tags: ['places.place'],
    summary: 'Add new entity to places',
    successStatus: 201,
  })
  .input(MicrosoftGraphPlaceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesCount = os
  .route({ method: 'GET', path: '/places/$count', summary: 'Get the number of the resource' })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesMicrosoftGraphRoom = os
  .route({
    method: 'GET',
    path: '/places/microsoft.graph.room',
    tags: ['place.room'],
    summary: 'Get the items of type microsoft.graph.room in the microsoft.graph.place collection',
  })
  .input(
    z.object({
      $top: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $skip: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      $search: z.string().exactOptional(),
      $filter: z.string().exactOptional(),
      $count: z.stringbool().exactOptional(),
      $orderby: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  'id desc',
                  'address',
                  'address desc',
                  'displayName',
                  'displayName desc',
                  'geoCoordinates',
                  'geoCoordinates desc',
                  'phone',
                  'phone desc',
                ]),
              )
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesMicrosoftGraphRoomCount = os
  .route({
    method: 'GET',
    path: '/places/microsoft.graph.room/$count',
    summary: 'Get the number of the resource',
  })
  .input(z.object({ $search: z.string().exactOptional(), $filter: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesPlaceId = os
  .route({
    method: 'GET',
    path: '/places/{place-id}',
    tags: ['places.place'],
    summary: 'Get place',
    description:
      'Get the properties and relationships of a place object specified by either its ID or email address. The **place** object can be one of the following types: Both **room** and **roomList** are derived from the place object.',
  })
  .input(
    z.object({
      'place-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePlacesPlaceId = os
  .route({
    method: 'DELETE',
    path: '/places/{place-id}',
    tags: ['places.place'],
    summary: 'Delete entity from places',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ 'place-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPlacesPlaceId = os
  .route({
    method: 'PATCH',
    path: '/places/{place-id}',
    tags: ['places.place'],
    summary: 'Update place',
    description:
      'Update the properties of place object, which can be a room or roomList. You can identify the **room** or **roomList** by specifying the **id** or **emailAddress** property.',
  })
  .input(z.object({ 'place-id': z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPlacesPlaceIdMicrosoftGraphRoom = os
  .route({
    method: 'GET',
    path: '/places/{place-id}/microsoft.graph.room',
    tags: ['place.room'],
    summary: 'Get the item of type microsoft.graph.place as microsoft.graph.room',
  })
  .input(
    z.object({
      'place-id': z.string(),
      $select: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(z.enum(['id', 'address', 'displayName', 'geoCoordinates', 'phone']))
              .refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
      $expand: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('*')).refine((val) => new Set(val).size === val.length),
          ),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
