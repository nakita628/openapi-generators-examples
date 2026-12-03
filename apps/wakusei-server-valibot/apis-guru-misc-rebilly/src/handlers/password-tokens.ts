import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
    }),
  )
  .output(v.array(ResetPasswordTokenSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
