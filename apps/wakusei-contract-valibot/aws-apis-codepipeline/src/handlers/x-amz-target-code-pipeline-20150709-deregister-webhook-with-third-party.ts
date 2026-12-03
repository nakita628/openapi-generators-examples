import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty =
  os.postXAmzTargetCodePipeline20150709DeregisterWebhookWithThirdParty.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
