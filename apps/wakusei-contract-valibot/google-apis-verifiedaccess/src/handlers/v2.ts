import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV2ChallengeGenerate = os.postV2ChallengeGenerate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2ChallengeVerify = os.postV2ChallengeVerify.handler(async ({ input }) => { throw new Error('Not implemented') })
