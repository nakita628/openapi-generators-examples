import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations =
  os.postXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
