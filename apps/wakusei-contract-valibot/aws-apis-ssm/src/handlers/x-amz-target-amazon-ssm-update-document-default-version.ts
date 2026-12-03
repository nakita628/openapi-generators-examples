import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion =
  os.postXAmzTargetAmazonSSMUpdateDocumentDefaultVersion.handler(async ({ input }) => { throw new Error('Not implemented') })
