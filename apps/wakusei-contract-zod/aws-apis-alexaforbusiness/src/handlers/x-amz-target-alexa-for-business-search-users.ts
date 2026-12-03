import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetAlexaForBusinessSearchUsers =
  os.postXAmzTargetAlexaForBusinessSearchUsers.handler(async ({ input }) => { throw new Error('Not implemented') })
