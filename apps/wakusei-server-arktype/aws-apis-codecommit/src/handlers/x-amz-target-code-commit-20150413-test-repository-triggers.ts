import { os } from '@orpc/server'
import {
  TestRepositoryTriggersInputSchema,
  TestRepositoryTriggersOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413TestRepositoryTriggers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.TestRepositoryTriggers',
    description:
      'Tests the functionality of repository triggers by sending information to the trigger target. If real data is available in the repository, the test sends data from the last commit. If no data is available, sample data is generated.',
    successDescription: 'Success',
  })
  .input(TestRepositoryTriggersInputSchema)
  .output(TestRepositoryTriggersOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
