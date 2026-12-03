import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CreateUserRequestBodySchema,
  DetailedUserResponseSchema,
  LoginAdminRequestBodySchema,
  UserLoginResponseSchema,
  UserResponseSchema,
} from '../components'

export const postUsers = os
  .route({ method: 'POST', path: '/users', tags: ['Users'], summary: 'Create-User' })
  .input(CreateUserRequestBodySchema)
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersLogin = os
  .route({ method: 'POST', path: '/users/login', tags: ['Users'], summary: 'Login-User' })
  .input(LoginAdminRequestBodySchema)
  .output(UserLoginResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postUsersLogout = os
  .route({ method: 'POST', path: '/users/logout', tags: ['Users'], summary: 'Logout-User' })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getUsersUserUsername = os
  .route({ method: 'GET', path: '/users/{UserUsername}', tags: ['Users'], summary: 'Get-User' })
  .input(z.object({ UserUsername: z.string() }))
  .output(DetailedUserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putUsersUserUsername = os
  .route({ method: 'PUT', path: '/users/{UserUsername}', tags: ['Users'], summary: 'Update-User' })
  .input(
    z.object({ UserUsername: z.string(), password: z.string().meta({ description: 'password' }) }),
  )
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteUsersUserUsername = os
  .route({
    method: 'DELETE',
    path: '/users/{UserUsername}',
    tags: ['Users'],
    summary: 'Delete-User',
  })
  .input(z.object({ UserUsername: z.string() }))
  .output(UserResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
