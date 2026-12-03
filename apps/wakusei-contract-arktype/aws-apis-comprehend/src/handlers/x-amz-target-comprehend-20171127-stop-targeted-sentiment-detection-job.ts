import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob =
  os.postXAmzTargetComprehend20171127StopTargetedSentimentDetectionJob.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
