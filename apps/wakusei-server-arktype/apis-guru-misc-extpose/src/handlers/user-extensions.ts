import { os } from '@orpc/server'
import { type } from 'arktype'
import { ExtensionSchema } from '../components'

export const getUserExtensions = os
  .route({
    method: 'GET',
    path: '/user-extensions',
    tags: ['user'],
    summary: 'Get User Extensions',
    description:
      'This endpoint allows you to get list of your extensions including extensions from the watchlist.',
    successDescription: 'successful operation',
  })
  .output(type(ExtensionSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
