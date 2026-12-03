import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeletePad = os.getDeletePad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeletePad = os.postDeletePad.handler(async ({ input }) => { throw new Error('Not implemented') })
