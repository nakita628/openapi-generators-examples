import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPolicyGenerationJobId = os.getPolicyGenerationJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPolicyGenerationJobId = os.putPolicyGenerationJobId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getPolicyGeneration = os.getPolicyGeneration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putPolicyGeneration = os.putPolicyGeneration.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPolicyValidation = os.postPolicyValidation.handler(async ({ input }) => { throw new Error('Not implemented') })
