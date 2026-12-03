import { os } from '@orpc/server'
import {
  RemoveAttributesFromFindingsRequestSchema,
  RemoveAttributesFromFindingsResponseSchema,
} from '../components'

export const postXAmzTargetInspectorServiceRemoveAttributesFromFindings = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=InspectorService.RemoveAttributesFromFindings',
    description:
      'Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists.',
    successDescription: 'Success',
  })
  .input(RemoveAttributesFromFindingsRequestSchema)
  .output(RemoveAttributesFromFindingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
