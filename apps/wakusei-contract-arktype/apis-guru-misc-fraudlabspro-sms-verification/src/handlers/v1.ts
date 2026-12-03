import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1VerificationResult = os.getV1VerificationResult.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1VerificationSend = os.postV1VerificationSend.handler(async ({ input }) => { throw new Error('Not implemented') })
