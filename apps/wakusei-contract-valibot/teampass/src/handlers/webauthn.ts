import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postWebauthnCreate = os.postWebauthnCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getWebauthnList = os.getWebauthnList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postWebauthnAssert = os.postWebauthnAssert.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteWebauthnDelete = os.deleteWebauthnDelete.handler(async ({ input }) => { throw new Error('Not implemented') })
