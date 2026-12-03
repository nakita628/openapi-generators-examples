import { os } from '@orpc/server'
import * as z from 'zod'
import { UserSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users', tags: ['Users'], summary: 'Fetch a list of Users' })
  .input(z.object({ userId: z.string().exactOptional() }))
  .output(z.array(UserSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create a User' })
  .input(UserSchema)
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({ method: 'PUT', path: '/users/{id}', tags: ['Users'], summary: 'Update a User' })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      administrator: z.boolean().exactOptional(),
      attributes: z.object({}).exactOptional(),
      coordinateFormat: z.string().exactOptional(),
      deviceLimit: z.int().exactOptional(),
      deviceReadonly: z.boolean().exactOptional(),
      disabled: z.boolean().exactOptional(),
      email: z.string().exactOptional(),
      expirationTime: z.iso
        .datetime({ offset: true })
        .meta({ description: 'in IS0 8601 format. eg. `1963-11-22T18:30:00Z`' })
        .exactOptional(),
      latitude: z.number().exactOptional(),
      limitCommands: z.boolean().exactOptional(),
      longitude: z.number().exactOptional(),
      map: z.string().exactOptional(),
      name: z.string().exactOptional(),
      password: z.string().exactOptional(),
      phone: z.string().exactOptional(),
      poiLayer: z.string().exactOptional(),
      readonly: z.boolean().exactOptional(),
      twelveHourFormat: z.boolean().exactOptional(),
      userLimit: z.int().exactOptional(),
      zoom: z.int().exactOptional(),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({
    method: 'DELETE',
    path: '/users/{id}',
    tags: ['Users'],
    summary: 'Delete a User',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
