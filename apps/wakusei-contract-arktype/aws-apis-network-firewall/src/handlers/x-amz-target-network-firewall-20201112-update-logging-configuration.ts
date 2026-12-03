import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration =
  os.postXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
