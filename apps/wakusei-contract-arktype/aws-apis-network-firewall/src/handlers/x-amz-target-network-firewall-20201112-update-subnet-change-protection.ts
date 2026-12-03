import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection =
  os.postXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
