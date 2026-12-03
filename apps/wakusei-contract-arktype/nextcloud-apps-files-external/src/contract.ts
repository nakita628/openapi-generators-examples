import { oc } from '@orpc/contract'
import { type } from 'arktype'
import { MountSchema, OCSMetaSchema } from './components'

export const contract = {
  getOcsV2PhpAppsFilesExternalApiV1Mounts: oc
    .route({
      method: 'GET',
      path: '/ocs/v2.php/apps/files_external/api/v1/mounts',
      tags: ['api'],
      summary: 'Get the mount points visible for this user',
      successDescription: 'User mounts returned',
    })
    .output(type({ ocs: type({ meta: OCSMetaSchema, data: type(MountSchema).array() }) })),
}
