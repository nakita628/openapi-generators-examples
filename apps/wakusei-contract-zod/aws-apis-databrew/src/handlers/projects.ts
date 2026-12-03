import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjects = os.getProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjects = os.postProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsName = os.getProjectsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsName = os.putProjectsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteProjectsName = os.deleteProjectsName.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsNameSendProjectSessionAction =
  os.putProjectsNameSendProjectSessionAction.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putProjectsNameStartProjectSession = os.putProjectsNameStartProjectSession.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
