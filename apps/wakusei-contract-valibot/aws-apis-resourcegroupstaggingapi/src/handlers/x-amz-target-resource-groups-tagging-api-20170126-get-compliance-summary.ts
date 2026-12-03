import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary =
  os.postXAmzTargetResourceGroupsTaggingAPI20170126GetComplianceSummary.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
