import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionUpdateGroup = os.getActionUpdateGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionUpdateGroup = os.postActionUpdateGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
