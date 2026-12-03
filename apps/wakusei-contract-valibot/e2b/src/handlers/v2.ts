import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getV2Sandboxes = os.getV2Sandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2Sandboxes = os.postV2Sandboxes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2SandboxesSandboxIDLogs = os.getV2SandboxesSandboxIDLogs.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postV2SandboxesSandboxIDConnect = os.postV2SandboxesSandboxIDConnect.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getV2Templates = os.getV2Templates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postV2TemplatesTemplateIDBuildsBuildID =
  os.postV2TemplatesTemplateIDBuildsBuildID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getV2TemplatesTemplateID = os.getV2TemplatesTemplateID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchV2TemplatesTemplateID = os.patchV2TemplatesTemplateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
