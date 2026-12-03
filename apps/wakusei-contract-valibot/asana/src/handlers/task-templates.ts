import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTaskTemplates = os.getTaskTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTaskTemplatesTaskTemplateGid = os.getTaskTemplatesTaskTemplateGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteTaskTemplatesTaskTemplateGid = os.deleteTaskTemplatesTaskTemplateGid.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postTaskTemplatesTaskTemplateGidInstantiateTask =
  os.postTaskTemplatesTaskTemplateGidInstantiateTask.handler(async ({ input }) => { throw new Error('Not implemented') })
