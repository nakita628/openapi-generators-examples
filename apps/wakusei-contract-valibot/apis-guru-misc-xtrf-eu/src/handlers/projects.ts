import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsFilesFileIdDownload = os.getProjectsFilesFileIdDownload.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsIds = os.getProjectsIds.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectId = os.getProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectId = os.deleteProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdContacts = os.getProjectsProjectIdContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdContacts = os.putProjectsProjectIdContacts.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdCustomFields = os.getProjectsProjectIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdCustomFields = os.putProjectsProjectIdCustomFields.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdDates = os.getProjectsProjectIdDates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdDates = os.putProjectsProjectIdDates.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getProjectsProjectIdFinance = os.getProjectsProjectIdFinance.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectsProjectIdFinancePayables = os.postProjectsProjectIdFinancePayables.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdFinancePayablesPayableId =
  os.putProjectsProjectIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectIdFinancePayablesPayableId =
  os.deleteProjectsProjectIdFinancePayablesPayableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsProjectIdFinanceReceivables =
  os.postProjectsProjectIdFinanceReceivables.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsProjectIdFinanceReceivablesReceivableId =
  os.putProjectsProjectIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsProjectIdFinanceReceivablesReceivableId =
  os.deleteProjectsProjectIdFinanceReceivablesReceivableId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdInstructions = os.getProjectsProjectIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putProjectsProjectIdInstructions = os.putProjectsProjectIdInstructions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postProjectsProjectIdLanguageCombinations =
  os.postProjectsProjectIdLanguageCombinations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsProjectIdTasks = os.postProjectsProjectIdTasks.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
