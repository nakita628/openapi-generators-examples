import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getTemplatesSensitivityInspectionsId = os.getTemplatesSensitivityInspectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putTemplatesSensitivityInspectionsId = os.putTemplatesSensitivityInspectionsId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getTemplatesSensitivityInspections = os.getTemplatesSensitivityInspections.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
