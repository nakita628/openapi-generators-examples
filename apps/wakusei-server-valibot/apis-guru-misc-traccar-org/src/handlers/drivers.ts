import { os } from '@orpc/server'
import * as v from 'valibot'
import { DriverSchema } from '../components'

export const getDrivers = os
  .route({
    method: 'GET',
    path: '/drivers',
    tags: ['Drivers'],
    summary: 'Fetch a list of Drivers',
    description: 'Without params, it returns a list of Drivers the user has access to',
  })
  .input(
    v.object({
      all: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      deviceId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      groupId: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      refresh: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  )
  .output(v.array(DriverSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDrivers = os
  .route({ method: 'POST', path: '/drivers', tags: ['Drivers'], summary: 'Create a Driver' })
  .input(DriverSchema)
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putDriversId = os
  .route({ method: 'PUT', path: '/drivers/{id}', tags: ['Drivers'], summary: 'Update a Driver' })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      attributes: v.optional(v.partial(v.object({}))),
      name: v.optional(v.string()),
      uniqueId: v.optional(v.string()),
    }),
  )
  .output(DriverSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDriversId = os
  .route({
    method: 'DELETE',
    path: '/drivers/{id}',
    tags: ['Drivers'],
    summary: 'Delete a Driver',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
