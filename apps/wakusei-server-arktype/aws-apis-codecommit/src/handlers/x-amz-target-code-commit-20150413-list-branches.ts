import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListBranchesOutputSchema, RepositoryNameSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListBranches = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
    description: 'Gets information about one or more branches in a repository.',
    successDescription: 'Success',
  })
  .input(
    type({
      'nextToken?': type('string'),
      repositoryName: type(RepositoryNameSchema).and(
        type('unknown').describe('The name of the repository that contains the branches.'),
      ),
    }),
  )
  .output(ListBranchesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
