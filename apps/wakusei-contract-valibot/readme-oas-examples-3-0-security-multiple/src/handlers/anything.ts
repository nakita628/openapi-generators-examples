import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postAnythingAnd = os.postAnythingAnd.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingOr = os.postAnythingOr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingAndOr = os.postAnythingAndOr.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnythingManyAndOr = os.postAnythingManyAndOr.handler(async ({ input }) => { throw new Error('Not implemented') })
