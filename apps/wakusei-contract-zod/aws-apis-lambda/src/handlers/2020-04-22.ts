import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const get20200422CodeSigningConfigs = os.get20200422CodeSigningConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const post20200422CodeSigningConfigs = os.post20200422CodeSigningConfigs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const get20200422CodeSigningConfigsCodeSigningConfigArn =
  os.get20200422CodeSigningConfigsCodeSigningConfigArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const put20200422CodeSigningConfigsCodeSigningConfigArn =
  os.put20200422CodeSigningConfigsCodeSigningConfigArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const delete20200422CodeSigningConfigsCodeSigningConfigArn =
  os.delete20200422CodeSigningConfigsCodeSigningConfigArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const get20200422CodeSigningConfigsCodeSigningConfigArnFunctions =
  os.get20200422CodeSigningConfigsCodeSigningConfigArnFunctions.handler(async ({ input }) => { throw new Error('Not implemented') })
