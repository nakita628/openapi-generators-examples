import { os } from '@orpc/server'
import { GetMergeOptionsInputSchema, GetMergeOptionsOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413GetMergeOptions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.GetMergeOptions',
    description:
      'Returns information about the merge options available for merging two specified branches. For details about why a merge option is not available, use GetMergeConflicts or DescribeMergeConflicts.',
    successDescription: 'Success',
  })
  .input(GetMergeOptionsInputSchema)
  .output(GetMergeOptionsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
