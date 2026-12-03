import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMacie = os.getMacie.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMacie = os.postMacie.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteMacie = os.deleteMacie.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMacie = os.patchMacie.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchMacieMembersId = os.patchMacieMembersId.handler(async ({ input }) => { throw new Error('Not implemented') })
