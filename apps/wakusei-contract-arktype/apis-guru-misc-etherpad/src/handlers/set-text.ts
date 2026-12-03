import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetText = os.getSetText.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetText = os.postSetText.handler(async ({ input }) => { throw new Error('Not implemented') })
