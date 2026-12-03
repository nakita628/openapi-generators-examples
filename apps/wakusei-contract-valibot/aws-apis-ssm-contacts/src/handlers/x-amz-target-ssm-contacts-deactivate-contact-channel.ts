import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetSSMContactsDeactivateContactChannel =
  os.postXAmzTargetSSMContactsDeactivateContactChannel.handler(async ({ input }) => { throw new Error('Not implemented') })
