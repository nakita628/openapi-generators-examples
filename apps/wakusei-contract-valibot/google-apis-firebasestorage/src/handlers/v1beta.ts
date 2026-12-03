import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1betaBucketAddFirebase = os.postV1betaBucketAddFirebase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1betaBucketRemoveFirebase = os.postV1betaBucketRemoveFirebase.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1betaName = os.getV1betaName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1betaParentBuckets = os.getV1betaParentBuckets.handler(async ({ input }) => { throw new Error('Not implemented') })
