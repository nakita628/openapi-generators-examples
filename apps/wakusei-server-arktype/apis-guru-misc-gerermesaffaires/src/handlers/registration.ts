import { os } from '@orpc/server'
import { type } from 'arktype'

export const getRegistration = os
  .route({
    method: 'GET',
    path: '/registration',
    description:
      'Returns the method to get the validation code or the link to register after invitation',
    successDescription: 'the method to get the validation code or the registration link',
  })
  .input(type({ Code: type('string') }))
  .output(type(type({ 'Message?': 'string' })).or(type({ 'url?': 'string' })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postRegistration = os
  .route({
    method: 'POST',
    path: '/registration',
    description: 'complete the invitation',
    successStatus: 201,
    successDescription: 'Id of the private space and the contract folder',
  })
  .input(type({ 'Code?': 'string', 'Secret?': 'string' }))
  .output(type({ 'Private?': type({ 'FolderId?': 'string', 'SpaceId?': 'string' }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
