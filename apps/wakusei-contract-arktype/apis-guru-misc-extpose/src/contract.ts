import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { ExtensionSchema } from './components'

export const contract = {
  getUserExtensions: oc
    .route({
      method: 'GET',
      path: '/user-extensions',
      tags: ['user'],
      summary: 'Get User Extensions',
      description:
        'This endpoint allows you to get list of your extensions including extensions from the watchlist.',
      successDescription: 'successful operation',
    })
    .output(type(ExtensionSchema).array()),
}
