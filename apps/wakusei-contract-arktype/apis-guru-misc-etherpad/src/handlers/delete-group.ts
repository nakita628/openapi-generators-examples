import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDeleteGroup = os.getDeleteGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDeleteGroup = os.postDeleteGroup.handler(async ({ input }) => { throw new Error('Not implemented') })
