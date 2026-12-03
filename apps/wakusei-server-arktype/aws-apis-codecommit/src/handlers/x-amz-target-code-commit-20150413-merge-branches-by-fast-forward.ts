import { os } from '@orpc/server'
import {
  MergeBranchesByFastForwardInputSchema,
  MergeBranchesByFastForwardOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413MergeBranchesByFastForward = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByFastForward',
    description: 'Merges two branches using the fast-forward merge strategy.',
    successDescription: 'Success',
  })
  .input(MergeBranchesByFastForwardInputSchema)
  .output(MergeBranchesByFastForwardOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
