import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getReportDefinitionReportId = os.getReportDefinitionReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const putReportDefinitionReportId = os.putReportDefinitionReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const deleteReportDefinitionReportId = os.deleteReportDefinitionReportId.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getReportDefinition = os.getReportDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postReportDefinition = os.postReportDefinition.handler(async ({ input }) => { throw new Error('Not implemented') })
