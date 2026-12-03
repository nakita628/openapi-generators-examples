import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionCopyImage = os.getActionCopyImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionCopyImage = os.postActionCopyImage.handler(async ({ input }) => { throw new Error('Not implemented') })
