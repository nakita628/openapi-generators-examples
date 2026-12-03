import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAnything = os.getAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAnything = os.postAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putAnything = os.putAnything.handler(async ({ input }) => { throw new Error('Not implemented') })
