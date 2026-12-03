import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getIntegrations = os.getIntegrations.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsJiraCloudProjects = os.getIntegrationsJiraCloudProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsJiraCloudProjectsProjectIdIssueTypes =
  os.getIntegrationsJiraCloudProjectsProjectIdIssueTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities =
  os.getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdPriorities.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus =
  os.getIntegrationsJiraCloudProjectsProjectIdIssueTypesIssueTypeIdStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIntegrationsJiraServerProjects = os.getIntegrationsJiraServerProjects.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getIntegrationsJiraServerProjectsProjectIdIssueTypes =
  os.getIntegrationsJiraServerProjectsProjectIdIssueTypes.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities =
  os.getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdPriorities.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
export const getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus =
  os.getIntegrationsJiraServerProjectsProjectIdIssueTypesIssueTypeIdStatus.handler(
    async ({ input }) => { throw new Error('Not implemented') },
  )
