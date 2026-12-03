import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1UrlInspectionIndexInspect = os.postV1UrlInspectionIndexInspect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1UrlTestingToolsMobileFriendlyTestRun =
  os.postV1UrlTestingToolsMobileFriendlyTestRun.handler(async ({ input }) => { throw new Error('Not implemented') })
