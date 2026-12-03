import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration =
  os.postXAmzTargetKinesisAnalytics20180523AddApplicationVpcConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
