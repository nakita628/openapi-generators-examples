import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreatePad = os.getCreatePad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreatePad = os.postCreatePad.handler(async ({ input }) => { throw new Error('Not implemented') })
