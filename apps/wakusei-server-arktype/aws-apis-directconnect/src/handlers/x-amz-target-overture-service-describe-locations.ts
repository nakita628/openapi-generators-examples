import { os } from '@orpc/server'
import { LocationsSchema } from '../components'

export const postXAmzTargetOvertureServiceDescribeLocations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OvertureService.DescribeLocations',
    description:
      'Lists the Direct Connect locations in the current Amazon Web Services Region. These are the locations that can be selected when calling <a>CreateConnection</a> or <a>CreateInterconnect</a>.',
    successDescription: 'Success',
  })
  .output(LocationsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
