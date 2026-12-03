import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getActionRegisterImage = os.getActionRegisterImage.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postActionRegisterImage = os.postActionRegisterImage.handler(async ({ input }) => { throw new Error('Not implemented') })
