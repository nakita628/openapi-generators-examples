import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTelephonyCredentials = os.getTelephonyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTelephonyCredentials = os.postTelephonyCredentials.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTelephonyCredentialsTags = os.getTelephonyCredentialsTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTelephonyCredentialsId = os.getTelephonyCredentialsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTelephonyCredentialsId = os.deleteTelephonyCredentialsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTelephonyCredentialsId = os.patchTelephonyCredentialsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTelephonyCredentialsIdActionsAction =
  os.postTelephonyCredentialsIdActionsAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTelephonyCredentialsIdToken = os.postTelephonyCredentialsIdToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
