import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1AcmeChallengeSetsRootDomain = os.getV1AcmeChallengeSetsRootDomain.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1AcmeChallengeSetsRootDomainRotateChallenges =
  os.postV1AcmeChallengeSetsRootDomainRotateChallenges.handler(async ({ input }) => { throw new Error('Not implemented') })
