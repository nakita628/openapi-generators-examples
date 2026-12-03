import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration =
  os.postXAmzTargetKinesisAnalytics20150814DeleteApplicationInputProcessingConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
