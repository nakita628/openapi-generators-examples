import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getFoldersPath = os.getFoldersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postFoldersPath = os.postFoldersPath.handler(async ({ input }) => { throw new Error('Not implemented') })
