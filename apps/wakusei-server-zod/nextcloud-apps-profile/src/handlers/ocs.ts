import { os } from '@orpc/server'
import * as z from 'zod'
import { OCSMetaSchema, SharedResourceSchema } from '../components'

export const getOcsV2PhpAppsProfileApiV1ResourcesUserId = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/profile/api/v1/resources/{userId}',
    tags: ['profile_api'],
    summary: 'Get resources shared between the current user and the specified user.',
    successDescription: 'The shared resources between the current user and the specified user.',
  })
  .input(z.object({ userId: z.string() }))
  .output(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(SharedResourceSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
