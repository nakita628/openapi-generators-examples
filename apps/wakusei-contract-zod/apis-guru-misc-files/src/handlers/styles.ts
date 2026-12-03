import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getStylesPath = os.getStylesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteStylesPath = os.deleteStylesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchStylesPath = os.patchStylesPath.handler(async ({ input }) => { throw new Error('Not implemented') })
