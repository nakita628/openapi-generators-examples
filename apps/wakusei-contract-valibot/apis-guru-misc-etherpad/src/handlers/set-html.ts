import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSetHTML = os.getSetHTML.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSetHTML = os.postSetHTML.handler(async ({ input }) => { throw new Error('Not implemented') })
