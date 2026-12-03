import { os } from '@orpc/server'
import * as v from 'valibot'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

export const getOcsV2PhpAppsProfileApiV1ResourcesUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/profile/api/v1/resources/{userId}',
    tags: ['profile_api'],
    summary: 'Get resources shared between the current user and the specified user.',
    successDescription: 'The shared resources between the current user and the specified user.',
  })
  .input(v.object({ userId: v.string() }))
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(SharedResourceSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
