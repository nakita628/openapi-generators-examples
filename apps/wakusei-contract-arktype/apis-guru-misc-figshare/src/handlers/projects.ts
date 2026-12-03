import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const getProjects = os.getProjects.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postProjectsSearch = os.postProjectsSearch.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectId = os.getProjectsProjectId.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getProjectsProjectIdArticles = os.getProjectsProjectIdArticles.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
