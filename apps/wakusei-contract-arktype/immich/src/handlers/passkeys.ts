import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPasskeys = os.getPasskeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postPasskeysAuthenticationFinish = os.postPasskeysAuthenticationFinish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPasskeysAuthenticationStart = os.postPasskeysAuthenticationStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPasskeysRegistrationFinish = os.postPasskeysRegistrationFinish.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postPasskeysRegistrationStart = os.postPasskeysRegistrationStart.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPasskeysId = os.getPasskeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deletePasskeysId = os.deletePasskeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchPasskeysId = os.patchPasskeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
