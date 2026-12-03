import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCopyPad = os.getCopyPad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCopyPad = os.postCopyPad.handler(async ({ input }) => { throw new Error('Not implemented') })
