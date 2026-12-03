import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getAuthKeys = os.getAuthKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthKeys = os.postAuthKeys.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthKeysAddUserId = os.postAuthKeysAddUserId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getAuthKeysViewAuthKeyId = os.getAuthKeysViewAuthKeyId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postAuthKeysEditAuthKeyId = os.postAuthKeysEditAuthKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteAuthKeysDeleteAuthKeyId = os.deleteAuthKeysDeleteAuthKeyId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
