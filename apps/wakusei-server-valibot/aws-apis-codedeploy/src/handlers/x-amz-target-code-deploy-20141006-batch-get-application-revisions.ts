import { os } from '@orpc/server'
import {
  BatchGetApplicationRevisionsInputSchema,
  BatchGetApplicationRevisionsOutputSchema,
} from '../components'

export const postXAmzTargetCodeDeploy20141006BatchGetApplicationRevisions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeDeploy_20141006.BatchGetApplicationRevisions',
    description:
      'Gets information about one or more application revisions. The maximum number of application revisions that can be returned is 25.',
    successDescription: 'Success',
  })
  .input(BatchGetApplicationRevisionsInputSchema)
  .output(BatchGetApplicationRevisionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
