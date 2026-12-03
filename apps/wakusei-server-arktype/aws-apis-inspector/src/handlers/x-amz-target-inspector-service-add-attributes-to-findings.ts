import { os } from '@orpc/server'
import {
  AddAttributesToFindingsRequestSchema,
  AddAttributesToFindingsResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceAddAttributesToFindings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.AddAttributesToFindings',
    description:
      'Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings.',
    successDescription: 'Success',
  })
  .input(AddAttributesToFindingsRequestSchema)
  .output(AddAttributesToFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
