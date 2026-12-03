import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getBackupPlans = os.getBackupPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putBackupPlans = os.putBackupPlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupPlansBackupPlanIdSelections = os.getBackupPlansBackupPlanIdSelections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putBackupPlansBackupPlanIdSelections = os.putBackupPlansBackupPlanIdSelections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBackupPlansBackupPlanId = os.postBackupPlansBackupPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteBackupPlansBackupPlanId = os.deleteBackupPlansBackupPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBackupPlansBackupPlanIdSelectionsSelectionId =
  os.getBackupPlansBackupPlanIdSelectionsSelectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteBackupPlansBackupPlanIdSelectionsSelectionId =
  os.deleteBackupPlansBackupPlanIdSelectionsSelectionId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupPlansBackupPlanIdToTemplate = os.getBackupPlansBackupPlanIdToTemplate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBackupPlansBackupPlanId = os.getBackupPlansBackupPlanId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postBackupTemplateJsonToPlan = os.postBackupTemplateJsonToPlan.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getBackupTemplatePlansTemplateIdToPlan =
  os.getBackupTemplatePlansTemplateIdToPlan.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupTemplatePlans = os.getBackupTemplatePlans.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getBackupPlansBackupPlanIdVersions = os.getBackupPlansBackupPlanIdVersions.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
