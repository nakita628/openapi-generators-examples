import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getMovePad = os.getMovePad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postMovePad = os.postMovePad.handler(async ({ input }) => { throw new Error('Not implemented') })
