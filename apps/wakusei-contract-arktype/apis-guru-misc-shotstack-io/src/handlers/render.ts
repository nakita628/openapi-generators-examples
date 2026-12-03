import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postRender = os.postRender.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getRenderId = os.getRenderId.handler(async ({ input }) => { throw new Error('Not implemented') })
