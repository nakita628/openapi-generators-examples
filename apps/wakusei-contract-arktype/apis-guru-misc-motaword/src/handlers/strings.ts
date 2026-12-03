import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStrings = os.getStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStrings = os.postStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putStrings = os.putStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStringsLanguageCodePackage = os.postStringsLanguageCodePackage.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getStringsLanguageCodePackageStatus = os.getStringsLanguageCodePackageStatus.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
