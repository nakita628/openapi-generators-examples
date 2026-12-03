import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getDocumentsTemplates = os.getDocumentsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsTemplates = os.postDocumentsTemplates.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getDocumentsTemplatesTemplateID = os.getDocumentsTemplatesTemplateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putDocumentsTemplatesTemplateID = os.putDocumentsTemplatesTemplateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteDocumentsTemplatesTemplateID = os.deleteDocumentsTemplatesTemplateID.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getDocumentsTemplatesTemplateIDLabels =
  os.getDocumentsTemplatesTemplateIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postDocumentsTemplatesTemplateIDLabels =
  os.postDocumentsTemplatesTemplateIDLabels.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteDocumentsTemplatesTemplateIDLabelsLabelID =
  os.deleteDocumentsTemplatesTemplateIDLabelsLabelID.handler(async ({ input }) => { throw new Error('Not implemented') })
