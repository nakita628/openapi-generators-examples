import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getPreviewSandboxIdPublic = os.getPreviewSandboxIdPublic.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreviewSandboxIdValidateAuthToken = os.getPreviewSandboxIdValidateAuthToken.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreviewSandboxIdAccess = os.getPreviewSandboxIdAccess.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getPreviewSignedPreviewTokenPortSandboxId =
  os.getPreviewSignedPreviewTokenPortSandboxId.handler(async ({ input }) => { throw new Error('Not implemented') })
