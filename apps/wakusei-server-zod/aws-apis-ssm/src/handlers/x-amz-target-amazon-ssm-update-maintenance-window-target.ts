import { os } from '@orpc/server'
import {
  UpdateMaintenanceWindowTargetRequestSchema,
  UpdateMaintenanceWindowTargetResultSchema,
} from '../components'

export const postXAmzTargetAmazonSSMUpdateMaintenanceWindowTarget = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.UpdateMaintenanceWindowTarget',
    description:
      "<p>Modifies the target of an existing maintenance window. You can change the following:</p> <ul> <li> <p>Name</p> </li> <li> <p>Description</p> </li> <li> <p>Owner</p> </li> <li> <p>IDs for an ID target</p> </li> <li> <p>Tags for a Tag target</p> </li> <li> <p>From any supported tag type to another. The three supported tag types are ID target, Tag target, and resource group. For more information, see <a>Target</a>.</p> </li> </ul> <note> <p>If a parameter is null, then the corresponding field isn't modified.</p> </note>",
    successDescription: 'Success',
  })
  .input(UpdateMaintenanceWindowTargetRequestSchema)
  .output(UpdateMaintenanceWindowTargetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
