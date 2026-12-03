import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionModifyAvailabilityZoneGroup = os.getActionModifyAvailabilityZoneGroup.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postActionModifyAvailabilityZoneGroup =
  os.postActionModifyAvailabilityZoneGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
