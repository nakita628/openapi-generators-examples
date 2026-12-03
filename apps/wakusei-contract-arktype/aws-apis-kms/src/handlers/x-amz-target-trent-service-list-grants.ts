import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetTrentServiceListGrants = os.postXAmzTargetTrentServiceListGrants.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
