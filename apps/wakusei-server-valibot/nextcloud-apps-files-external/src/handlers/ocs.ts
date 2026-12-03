import { os } from '@orpc/server'
import * as v from 'valibot'
import { MountSchema, OCSMetaSchema } from '../components'

export const getOcsV2PhpAppsFilesExternalApiV1Mounts = os
  .route({
    method: 'GET',
    path: '/ocs/v2.php/apps/files_external/api/v1/mounts',
    tags: ['api'],
    summary: 'Get the mount points visible for this user',
    successDescription: 'User mounts returned',
  })
  .output(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(MountSchema) }) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
