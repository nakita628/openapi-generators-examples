import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplatesTemplateIDFilesHash = os.getTemplatesTemplateIDFilesHash.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplates = os.getTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateID = os.getTemplatesTemplateID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTemplateID = os.deleteTemplatesTemplateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const patchTemplatesTemplateID = os.patchTemplatesTemplateID.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateIDBuilds = os.getTemplatesTemplateIDBuilds.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIDBuildsBuildIDStatus =
  os.getTemplatesTemplateIDBuildsBuildIDStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateIDBuildsBuildIDLogs =
  os.getTemplatesTemplateIDBuildsBuildIDLogs.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postTemplatesTags = os.postTemplatesTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteTemplatesTags = os.deleteTemplatesTags.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesTemplateIDTags = os.getTemplatesTemplateIDTags.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIDTagsGroups = os.getTemplatesTemplateIDTagsGroups.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIDTagsCount = os.getTemplatesTemplateIDTagsCount.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIDTagsExists = os.getTemplatesTemplateIDTagsExists.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesTemplateIDTagsTagAssignments =
  os.getTemplatesTemplateIDTagsTagAssignments.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getTemplatesAliasesAlias = os.getTemplatesAliasesAlias.handler(async ({ input }) => { throw new Error('Not implemented') })
