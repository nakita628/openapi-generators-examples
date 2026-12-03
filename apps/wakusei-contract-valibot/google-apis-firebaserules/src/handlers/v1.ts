import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV1Name = os.patchV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameReleases = os.getV1NameReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameReleases = os.postV1NameReleases.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameRulesets = os.getV1NameRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameRulesets = os.postV1NameRulesets.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV1NameGetExecutable = os.getV1NameGetExecutable.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameTest = os.postV1NameTest.handler(async ({ input }) => { throw new Error('Not implemented') })
