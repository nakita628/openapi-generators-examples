import { os } from '@orpc/server'
import {
  MergeBranchesByThreeWayInputSchema,
  MergeBranchesByThreeWayOutputSchema,
} from '../components'

export const postXAmzTargetCodeCommit20150413MergeBranchesByThreeWay = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.MergeBranchesByThreeWay',
    description: 'Merges two specified branches using the three-way merge strategy.',
    successDescription: 'Success',
  })
  .input(MergeBranchesByThreeWayInputSchema)
  .output(MergeBranchesByThreeWayOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
