import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionDescribeTags = os.getActionDescribeTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionDescribeTags = os.postActionDescribeTags.handler(async ({ input }) => { throw new Error('Not implemented') })
