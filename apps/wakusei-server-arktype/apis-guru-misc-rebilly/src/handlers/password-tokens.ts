import { os } from '@orpc/server'
import { type } from 'arktype'
import { ResetPasswordTokenSchema } from '../components'

export const getPasswordTokens = os
  .route({
    method: 'GET',
    path: '/password-tokens',
    tags: ['Customer Authentication'],
    summary: 'Retrieve a list of tokens',
    description: 'Retrieve a list of tokens.\n',
    successDescription: 'A list of Reset Password Tokens was retrieved successfully.',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
    }),
  )
  .output(type(ResetPasswordTokenSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasswordTokens = os
  .route({
    method: 'POST',
    path: '/password-tokens',
    tags: ['Customer Authentication'],
    summary: 'Create a Reset Password Token',
    description: 'Create a Reset Password Token.\n',
    successStatus: 201,
    successDescription: 'Reset Password Token was created.',
  })
  .input(ResetPasswordTokenSchema)
  .output(ResetPasswordTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPasswordTokensId = os
  .route({
    method: 'GET',
    path: '/password-tokens/{id}',
    tags: ['Customer Authentication'],
    summary: 'Retrieve a Reset Password Token',
    description: 'Retrieve a Reset Password Token with specified identifier string.\n',
    successDescription: 'ResetPasswordToken was retrieved successfully.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .output(ResetPasswordTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePasswordTokensId = os
  .route({
    method: 'DELETE',
    path: '/password-tokens/{id}',
    tags: ['Customer Authentication'],
    summary: 'Delete a Reset Password Token',
    description: 'Delete a Reset Password Token with predefined identifier string.\n',
    successStatus: 204,
    successDescription: 'ResetPasswordToken was deleted.',
  })
  .input(
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
