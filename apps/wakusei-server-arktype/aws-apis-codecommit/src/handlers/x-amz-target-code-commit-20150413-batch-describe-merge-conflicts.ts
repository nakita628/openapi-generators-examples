import { os } from '@orpc/server'
import {
  BatchDescribeMergeConflictsInputSchema,
  BatchDescribeMergeConflictsOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413BatchDescribeMergeConflicts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.BatchDescribeMergeConflicts',
    description:
      'Returns information about one or more merge conflicts in the attempted merge of two commit specifiers using the squash or three-way merge strategy.',
    successDescription: 'Success',
  })
  .input(BatchDescribeMergeConflictsInputSchema)
  .output(BatchDescribeMergeConflictsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
