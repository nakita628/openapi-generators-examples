import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getApplicationTemplates = os.getApplicationTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getApplicationTemplatesCount = os.getApplicationTemplatesCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getApplicationTemplatesApplicationTemplateId =
  os.getApplicationTemplatesApplicationTemplateId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate =
  os.postApplicationTemplatesApplicationTemplateIdMicrosoftGraphInstantiate.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
