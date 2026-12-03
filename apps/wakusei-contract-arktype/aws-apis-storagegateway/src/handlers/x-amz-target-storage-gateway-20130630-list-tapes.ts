import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetStorageGateway20130630ListTapes =
  os.postXAmzTargetStorageGateway20130630ListTapes.handler(async ({ input }) => { throw new Error('Not implemented') })
