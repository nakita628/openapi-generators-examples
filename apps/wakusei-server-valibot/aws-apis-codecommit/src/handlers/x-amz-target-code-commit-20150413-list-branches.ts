import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListBranchesOutputSchema, RepositoryNameSchema } from '../components'

export const postXAmzTargetCodeCommit20150413ListBranches = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=CodeCommit_20150413.ListBranches',
    description: 'Gets information about one or more branches in a repository.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      nextToken: v.optional(v.string()),
      repositoryName: v.intersect([
        RepositoryNameSchema,
        v.pipe(v.any(), v.description('The name of the repository that contains the branches.')),
      ]),
    }),
  )
  .output(ListBranchesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
