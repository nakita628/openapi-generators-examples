import { os } from '@orpc/server'
import { GetBlueprintsRequestSchema, GetBlueprintsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBlueprints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBlueprints',
    description:
      '<p>Returns the list of available instance images, or <i>blueprints</i>. You can use a blueprint to create a new instance already running a specific operating system, as well as a preinstalled app or development stack. The software each instance is running depends on the blueprint image you choose.</p> <note> <p>Use active blueprints when creating new instances. Inactive blueprints are listed to support customers with existing instances and are not necessarily available to create new instances. Blueprints are marked inactive when they become outdated due to operating system updates or new application releases.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetBlueprintsRequestSchema)
  .output(GetBlueprintsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
