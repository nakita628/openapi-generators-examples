import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetCodePipeline20150709ListPipelines =
  os.postXAmzTargetCodePipeline20150709ListPipelines.handler(async ({ input }) => { throw new Error('Not implemented') })
