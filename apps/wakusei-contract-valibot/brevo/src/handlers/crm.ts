import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCrmAttributes = os.postCrmAttributes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmAttributesId = os.deleteCrmAttributesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmAttributesId = os.patchCrmAttributesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmAttributesCompanies = os.getCrmAttributesCompanies.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmAttributesDeals = os.getCrmAttributesDeals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmDeals = os.getCrmDeals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmDeals = os.postCrmDeals.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmDealsImport = os.postCrmDealsImport.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmDealsLinkUnlinkId = os.patchCrmDealsLinkUnlinkId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmDealsId = os.getCrmDealsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmDealsId = os.deleteCrmDealsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmDealsId = os.patchCrmDealsId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmFiles = os.getCrmFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmFiles = os.postCrmFiles.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmFilesId = os.getCrmFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmFilesId = os.deleteCrmFilesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmFilesIdData = os.getCrmFilesIdData.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmNotes = os.getCrmNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmNotes = os.postCrmNotes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmNotesId = os.getCrmNotesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmNotesId = os.deleteCrmNotesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmNotesId = os.patchCrmNotesId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmPipelineDetails = os.getCrmPipelineDetails.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmPipelineDetailsAll = os.getCrmPipelineDetailsAll.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmPipelineDetailsPipelineID = os.getCrmPipelineDetailsPipelineID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCrmTasks = os.getCrmTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCrmTasks = os.postCrmTasks.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmTasksId = os.getCrmTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCrmTasksId = os.deleteCrmTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const patchCrmTasksId = os.patchCrmTasksId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCrmTasktypes = os.getCrmTasktypes.handler(async ({ input }) => { throw new Error('Not implemented') })
