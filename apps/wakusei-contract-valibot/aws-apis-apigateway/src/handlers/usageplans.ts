import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getUsageplans = os.getUsageplans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postUsageplans = os.postUsageplans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getUsageplansUsageplanIdKeys = os.getUsageplansUsageplanIdKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postUsageplansUsageplanIdKeys = os.postUsageplansUsageplanIdKeys.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsageplansUsageplanId = os.getUsageplansUsageplanId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteUsageplansUsageplanId = os.deleteUsageplansUsageplanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchUsageplansUsageplanId = os.patchUsageplansUsageplanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsageplansUsageplanIdKeysKeyId = os.getUsageplansUsageplanIdKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteUsageplansUsageplanIdKeysKeyId = os.deleteUsageplansUsageplanIdKeysKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getUsageplansUsageplanIdUsageStartDateEndDate =
  os.getUsageplansUsageplanIdUsageStartDateEndDate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchUsageplansUsageplanIdKeysKeyIdUsage =
  os.patchUsageplansUsageplanIdKeysKeyIdUsage.handler(async ({ input }) => { throw new Error('Not implemented') })
