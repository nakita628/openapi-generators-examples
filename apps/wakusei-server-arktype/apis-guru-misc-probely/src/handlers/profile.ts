import { os } from '@orpc/server'
import { type } from 'arktype'
import { PasswordSchema, UserSchema } from '../components'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile/',
    tags: ['Users'],
    summary: 'User data',
    successDescription: 'User object',
  })
  .input(
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'length?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'ordering?': type('string'),
      'search?': type('string'),
    }),
  )
  .output(UserSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfileChangePassword = os
  .route({
    method: 'POST',
    path: '/profile/change_password/',
    tags: ['Users'],
    summary: 'Change user password',
    description:
      'Our password policy requires a minimum password length of 10 chars with\nat least one symbol or number.\n',
    successDescription: 'Success',
  })
  .input(
    type({
      confpassword: type(type('unknown').describe('New user password (confirmation)')).and(
        PasswordSchema,
      ),
      current_password: type(type('unknown').describe('Current user password')).and(PasswordSchema),
      password: type(type('unknown').describe('New user password')).and(PasswordSchema),
    }),
  )
  .output(type({ 'message?': type('string').describe('Message') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
