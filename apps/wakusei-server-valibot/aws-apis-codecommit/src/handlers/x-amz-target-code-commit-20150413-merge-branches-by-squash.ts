import { os } from '@orpc/server'
import { MergeBranchesBySquashInputSchema, MergeBranchesBySquashOutputSchema } from '../components'

export const postXAmzTargetCodeCommit20150413MergeBranchesBySquash = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesBySquash',
    description: 'Merges two branches using the squash merge strategy.',
    successDescription: 'Success',
  })
  .input(MergeBranchesBySquashInputSchema)
  .output(MergeBranchesBySquashOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
