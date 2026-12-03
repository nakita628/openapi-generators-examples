import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postV1EnvironmentAddPublicKey = os.postV1EnvironmentAddPublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV1EnvironmentRemovePublicKey = os.postV1EnvironmentRemovePublicKey.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV1Name = os.getV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteV1Name = os.deleteV1Name.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameAuthorize = os.postV1NameAuthorize.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameCancel = os.postV1NameCancel.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV1NameStart = os.postV1NameStart.handler(async ({ input }) => { throw new Error('Not implemented') })
