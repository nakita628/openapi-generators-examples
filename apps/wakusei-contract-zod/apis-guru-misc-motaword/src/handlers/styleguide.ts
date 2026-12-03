import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStyleguide = os.getStyleguide.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postStyleguide = os.postStyleguide.handler(async ({ input }) => { throw new Error('Not implemented') })
