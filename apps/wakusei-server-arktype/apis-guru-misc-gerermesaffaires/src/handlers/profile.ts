import { os } from '@orpc/server'
import { type } from 'arktype'

export const getProfile = os
  .route({
    method: 'GET',
    path: '/profile',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
  .input(type({ 'Contract?': type('string') }))
  .output(
    type({
      'Birth?': type({
        'City?': 'string',
        'Country?': 'string',
        'Date?': 'string',
        'ZipCode?': 'string',
      }),
      'BirthName?': 'string',
      'FirstName?': 'string',
      'Name?': 'string',
      'PrivateSpaceId?': 'string',
      'Sex?': "'male' | 'female'",
      'Status?': "'validated' | 'not validated'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postProfile = os
  .route({
    method: 'POST',
    path: '/profile',
    description: 'create infos of profile',
    successStatus: 204,
  })
  .input(
    type({
      'Birth?': type({
        'City?': 'string',
        'Country?': 'string',
        'Date?': 'string',
        'ZipCode?': 'string',
      }),
      'BirthName?': 'string',
      'Email?': 'string',
      'FirstName?': 'string',
      'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Name?': 'string',
      'Sex?': "'male' | 'female'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfile = os
  .route({
    method: 'PATCH',
    path: '/profile',
    description: 'modify infos of profile',
    successStatus: 204,
  })
  .input(
    type({
      'Birth?': type({
        'City?': 'string',
        'Country?': 'string',
        'Date?': 'string',
        'ZipCode?': 'string',
      }),
      'BirthName?': 'string',
      'Email?': 'string',
      'FirstName?': 'string',
      'IDFile?': type({ 'Content64Encoded?': 'string', 'Name?': 'string' }),
      'Name?': 'string',
      'Sex?': "'male' | 'female'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileEmail = os
  .route({
    method: 'PATCH',
    path: '/profile/email',
    description: 'modify email of profile',
    successStatus: 204,
  })
  .input(
    type(type({ 'Email?': 'string' })).or(
      type({ 'Email?': 'string', 'EmailCode?': 'string', 'SMSCode?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getProfileIdFile = os
  .route({
    method: 'GET',
    path: '/profile/id-file',
    description: 'Returns status of member',
    successDescription: 'the status of the member',
  })
  .input(type({ 'Contract?': type('string') }))
  .output(
    type({
      'Birth?': type({
        'City?': 'string',
        'Country?': 'string',
        'Date?': 'string',
        'ZipCode?': 'string',
      }),
      'BirthName?': 'string',
      'FirstName?': 'string',
      'IDFile?': type({ 'Content64Encoded?': 'string' }),
      'Name?': 'string',
      'PrivateSpaceId?': 'string',
      'Sex?': "'male' | 'female'",
      'Status?': "'validated' | 'not validated'",
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchProfileMobile = os
  .route({
    method: 'PATCH',
    path: '/profile/mobile',
    description: 'modify mobile of profile',
    successStatus: 204,
  })
  .input(
    type(type({ 'Mobile?': 'string' })).or(
      type({ 'Mobile?': 'string', 'Password?': 'string', 'SMSCode?': 'string' }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
