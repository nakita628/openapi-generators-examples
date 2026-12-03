import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCreateGroupPad = os.getCreateGroupPad.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCreateGroupPad = os.postCreateGroupPad.handler(async ({ input }) => { throw new Error('Not implemented') })
