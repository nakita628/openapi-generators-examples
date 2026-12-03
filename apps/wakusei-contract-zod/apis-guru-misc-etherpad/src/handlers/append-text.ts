import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAppendText = os.getAppendText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAppendText = os.postAppendText.handler(async ({ input }) => { throw new Error('Not implemented') })
