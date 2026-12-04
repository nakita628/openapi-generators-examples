import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSharesId = os.getSharesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharesId = os.postSharesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharesIdFiles = os.getSharesIdFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSharesIdDirs = os.getSharesIdDirs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSharesIdFileName = os.postSharesIdFileName.handler(async ({ input }) => { throw new Error('Not implemented') })
