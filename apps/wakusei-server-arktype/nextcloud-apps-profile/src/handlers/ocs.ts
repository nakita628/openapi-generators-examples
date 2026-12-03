import { os } from '@orpc/server'
import { type } from 'arktype'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

export const getOcsV2PhpAppsProfileApiV1ResourcesUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/profile/api/v1/resources/{userId}',
    tags: ['profile_api'],
    summary: 'Get resources shared between the current user and the specified user.',
    successDescription: 'The shared resources between the current user and the specified user.',
  })
  .input(type({ userId: type('string') }))
  .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(SharedResourceSchema).array() }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
