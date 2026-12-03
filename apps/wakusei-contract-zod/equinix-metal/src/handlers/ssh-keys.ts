import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getSshKeys = os.getSshKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postSshKeys = os.postSshKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getSshKeysId = os.getSshKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putSshKeysId = os.putSshKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteSshKeysId = os.deleteSshKeysId.handler(async ({ input }) => { throw new Error('Not implemented') })
