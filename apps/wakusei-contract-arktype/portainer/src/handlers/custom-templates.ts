import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getCustomTemplates = os.getCustomTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomTemplatesId = os.getCustomTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomTemplatesId = os.putCustomTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCustomTemplatesId = os.deleteCustomTemplatesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCustomTemplatesIdFile = os.getCustomTemplatesIdFile.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCustomTemplatesIdGitFetch = os.putCustomTemplatesIdGitFetch.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomTemplatesCreateFile = os.postCustomTemplatesCreateFile.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomTemplatesCreateRepository = os.postCustomTemplatesCreateRepository.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postCustomTemplatesCreateString = os.postCustomTemplatesCreateString.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
