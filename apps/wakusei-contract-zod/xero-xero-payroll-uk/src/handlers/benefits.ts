import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBenefits = os.getBenefits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postBenefits = os.postBenefits.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBenefitsId = os.getBenefitsId.handler(async ({ input }) => { throw new Error('Not implemented') })
