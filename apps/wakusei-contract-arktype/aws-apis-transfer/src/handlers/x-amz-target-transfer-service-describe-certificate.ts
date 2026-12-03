import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTransferServiceDescribeCertificate =
  os.postXAmzTargetTransferServiceDescribeCertificate.handler(async ({ input }) => { throw new Error('Not implemented') })
