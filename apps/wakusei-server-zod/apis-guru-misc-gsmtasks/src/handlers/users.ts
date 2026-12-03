import { os } from '@orpc/server'
import * as z from 'zod'
import { NestedAddressSchema } from '../components'

export const getUsers = os
  .route({ method: 'GET', path: '/users/', tags: ['users'] })
  .input(
    z.object({
      cursor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      format: z.enum(['json', 'xml']).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      search: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsers = os
  .route({ method: 'POST', path: '/users/', tags: ['users'] })
  .input(
    z.object({
      format: z.enum(['json', 'xml']).exactOptional(),
      address: NestedAddressSchema.exactOptional(),
      display_name: z.string().meta({ readOnly: true }),
      email: z.email(),
      first_name: z.string().max(30).exactOptional(),
      id: z.uuid().meta({ readOnly: true }),
      last_name: z.string().max(30).exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      phone: z.string().max(128).exactOptional(),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersId = os
  .route({ method: 'GET', path: '/users/{id}/', tags: ['users'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersId = os
  .route({ method: 'PUT', path: '/users/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      address: NestedAddressSchema.exactOptional(),
      display_name: z.string().meta({ readOnly: true }),
      email: z.email(),
      first_name: z.string().max(30).exactOptional(),
      last_name: z.string().max(30).exactOptional(),
      phone: z.string().max(128).exactOptional(),
      url: z.url().meta({ readOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersId = os
  .route({ method: 'DELETE', path: '/users/{id}/', tags: ['users'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchUsersId = os
  .route({ method: 'PATCH', path: '/users/{id}/', tags: ['users'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      address: NestedAddressSchema.exactOptional(),
      display_name: z.string().meta({ readOnly: true }).exactOptional(),
      email: z.email().exactOptional(),
      first_name: z.string().max(30).exactOptional(),
      last_name: z.string().max(30).exactOptional(),
      phone: z.string().max(128).exactOptional(),
      url: z.url().meta({ readOnly: true }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersIdActivate = os
  .route({ method: 'POST', path: '/users/{id}/activate/', tags: ['users'] })
  .input(
    z.object({
      id: z.uuid(),
      format: z.enum(['json', 'xml']).exactOptional(),
      password: z.string().meta({ writeOnly: true }).exactOptional(),
      token: z.uuid().meta({ writeOnly: true }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersIdOnDuty = os
  .route({ method: 'GET', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersIdOnDuty = os
  .route({ method: 'PUT', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(
    z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional(), account: z.url() }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersIdOnDuty = os
  .route({ method: 'DELETE', path: '/users/{id}/on_duty/', tags: ['users'] })
  .input(z.object({ id: z.uuid(), format: z.enum(['json', 'xml']).exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
