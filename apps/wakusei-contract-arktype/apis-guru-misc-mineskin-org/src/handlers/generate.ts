import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGenerateUpload = os.postGenerateUpload.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGenerateUrl = os.postGenerateUrl.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGenerateUser = os.postGenerateUser.handler(async ({ input }) => { throw new Error('Not implemented') })
