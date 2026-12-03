import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postTemplateAddUserTemplateId = os.postTemplateAddUserTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplateCreate = os.postTemplateCreate.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplateCreateEmbeddedDraft = os.postTemplateCreateEmbeddedDraft.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplateDeleteTemplateId = os.postTemplateDeleteTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplateFilesTemplateId = os.getTemplateFilesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplateFilesAsDataUriTemplateId = os.getTemplateFilesAsDataUriTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplateFilesAsFileUrlTemplateId = os.getTemplateFilesAsFileUrlTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplateTemplateId = os.getTemplateTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplateList = os.getTemplateList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplateRemoveUserTemplateId = os.postTemplateRemoveUserTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTemplateUpdateFilesTemplateId = os.postTemplateUpdateFilesTemplateId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
