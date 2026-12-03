import { implement } from '@orpc/server'
import { contract } from '../contract'

const os = implement(contract)

export const postCmsSourceCode202609ExtractAsync = os.postCmsSourceCode202609ExtractAsync.handler(
  async ({ input }) => { throw new Error('Not implemented') },
)
export const getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus =
  os.getCmsSourceCode202609ExtractAsyncTasksTaskIdStatus.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCmsSourceCode202609EnvironmentContentPath =
  os.getCmsSourceCode202609EnvironmentContentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCmsSourceCode202609EnvironmentContentPath =
  os.postCmsSourceCode202609EnvironmentContentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const putCmsSourceCode202609EnvironmentContentPath =
  os.putCmsSourceCode202609EnvironmentContentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const deleteCmsSourceCode202609EnvironmentContentPath =
  os.deleteCmsSourceCode202609EnvironmentContentPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const getCmsSourceCode202609EnvironmentMetadataPath =
  os.getCmsSourceCode202609EnvironmentMetadataPath.handler(async ({ input }) => { throw new Error('Not implemented') })
export const postCmsSourceCode202609EnvironmentValidatePath =
  os.postCmsSourceCode202609EnvironmentValidatePath.handler(async ({ input }) => { throw new Error('Not implemented') })
