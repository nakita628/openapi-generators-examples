import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  LoginResponseDtoSchema,
  PasskeyAuthenticationFinishDtoSchema,
  PasskeyAuthenticationOptionsDtoSchema,
  PasskeyRegistrationFinishDtoSchema,
  PasskeyRegistrationOptionsDtoSchema,
  PasskeyResponseDtoSchema,
} from '../components'

export const getPasskeys = os
  .route({
    method: 'GET',
    path: '/passkeys',
    tags: ['Passkeys'],
    summary: 'Search passkeys',
    description: 'Search the passkeys of the current user.',
  })
  .input(
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
      ),
    }),
  )
  .output(v.array(PasskeyResponseDtoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasskeysAuthenticationFinish = os
  .route({
    method: 'POST',
    path: '/passkeys/authentication/finish',
    tags: ['Passkeys'],
    summary: 'Finish passkey authentication',
    description: 'Verify the response from the authenticator and receive a session token.',
    successStatus: 201,
  })
  .input(PasskeyAuthenticationFinishDtoSchema)
  .output(LoginResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasskeysAuthenticationStart = os
  .route({
    method: 'POST',
    path: '/passkeys/authentication/start',
    tags: ['Passkeys'],
    summary: 'Start passkey authentication',
    description: 'Generate the options used by the browser to sign in with a passkey.',
  })
  .output(PasskeyAuthenticationOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasskeysRegistrationFinish = os
  .route({
    method: 'POST',
    path: '/passkeys/registration/finish',
    tags: ['Passkeys'],
    summary: 'Finish passkey registration',
    description:
      'Verify the response from the authenticator and save the new passkey for the current user.',
    successStatus: 201,
  })
  .input(PasskeyRegistrationFinishDtoSchema)
  .output(PasskeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPasskeysRegistrationStart = os
  .route({
    method: 'POST',
    path: '/passkeys/registration/start',
    tags: ['Passkeys'],
    summary: 'Start passkey registration',
    description:
      'Generate the options used by the browser to create a new passkey for the current user.',
  })
  .output(PasskeyRegistrationOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPasskeysId = os
  .route({
    method: 'GET',
    path: '/passkeys/{id}',
    tags: ['Passkeys'],
    summary: 'Retrieve a passkey',
    description: 'Retrieve a passkey by its ID. The current user must own this passkey.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .output(PasskeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deletePasskeysId = os
  .route({
    method: 'DELETE',
    path: '/passkeys/{id}',
    tags: ['Passkeys'],
    summary: 'Delete a passkey',
    description: 'Delete a passkey by its ID. The current user must own this passkey.',
    successStatus: 204,
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPasskeysId = os
  .route({
    method: 'PATCH',
    path: '/passkeys/{id}',
    tags: ['Passkeys'],
    summary: 'Update a passkey',
    description: 'Update the name of a passkey by its ID. The current user must own this passkey.',
  })
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      name: v.pipe(
        v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
        v.description('Passkey name'),
      ),
    }),
  )
  .output(PasskeyResponseDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
