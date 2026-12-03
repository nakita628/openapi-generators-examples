import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionSelect = os.getActionSelect.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionSelect = os.postActionSelect.handler(async ({ input }) => { throw new Error('Not implemented') })
