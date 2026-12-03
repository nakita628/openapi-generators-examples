import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnythingStrings = os.getAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingStrings = os.postAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnythingStrings = os.putAnythingStrings.handler(async ({ input }) => { throw new Error('Not implemented') })
