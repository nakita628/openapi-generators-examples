import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postStandardsDeregister = os.postStandardsDeregister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStandardsRegister = os.postStandardsRegister.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStandards = os.getStandards.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getStandardsControlsStandardsSubscriptionArn =
  os.getStandardsControlsStandardsSubscriptionArn.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStandardsGet = os.postStandardsGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStandardsControlStandardsControlArn =
  os.patchStandardsControlStandardsControlArn.handler(async ({ input }) => { throw new Error('Not implemented') })
