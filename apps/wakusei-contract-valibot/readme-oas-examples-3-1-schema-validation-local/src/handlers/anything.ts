import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingNumbers = os.getAnythingNumbers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingStrings = os.getAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingJsonschemaFormats = os.getAnythingJsonschemaFormats.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getAnythingOasFormats = os.getAnythingOasFormats.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAnythingBooleans = os.getAnythingBooleans.handler(async ({ input }) => { throw new Error('Not implemented') })
