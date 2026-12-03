import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postGraphDatasourcesGet = os.postGraphDatasourcesGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraph = os.postGraph.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphMembers = os.postGraphMembers.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphRemoval = os.postGraphRemoval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphMembersRemoval = os.postGraphMembersRemoval.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphMembersGet = os.postGraphMembersGet.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphDatasourcesList = os.postGraphDatasourcesList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphMembersList = os.postGraphMembersList.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postGraphMemberMonitoringstate = os.postGraphMemberMonitoringstate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const postGraphDatasourcesUpdate = os.postGraphDatasourcesUpdate.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
