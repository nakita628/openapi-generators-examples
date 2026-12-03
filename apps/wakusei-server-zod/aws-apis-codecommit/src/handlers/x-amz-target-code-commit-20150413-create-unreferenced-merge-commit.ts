import { os } from '@orpc/server'
import {
  CreateUnreferencedMergeCommitInputSchema,
  CreateUnreferencedMergeCommitOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413CreateUnreferencedMergeCommit = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.CreateUnreferencedMergeCommit',
    description:
      '<p>Creates an unreferenced commit that represents the result of merging two branches using a specified merge strategy. This can help you determine the outcome of a potential merge. This API cannot be used with the fast-forward merge strategy because that strategy does not create a merge commit.</p> <note> <p>This unreferenced merge commit can only be accessed using the GetCommit API or through git commands such as git fetch. To retrieve this commit, you must specify its commit ID or otherwise reference it.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateUnreferencedMergeCommitInputSchema)
  .output(CreateUnreferencedMergeCommitOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
