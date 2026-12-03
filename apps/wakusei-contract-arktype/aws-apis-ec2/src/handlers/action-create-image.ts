import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCreateImage = os.getActionCreateImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCreateImage = os.postActionCreateImage.handler(async ({ input }) => { throw new Error('Not implemented') })
