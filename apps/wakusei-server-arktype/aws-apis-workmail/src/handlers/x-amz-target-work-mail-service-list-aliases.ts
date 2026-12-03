import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  ListAliasesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListAliases = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListAliases',
    description: 'Creates a paginated call to list the aliases associated with a given entity.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier for the organization under which the entity exists.',
        ),
      ),
      EntityId: type(WorkMailIdentifierSchema).and(
        type('unknown').describe('The identifier for the entity for which to list the aliases.'),
      ),
    }),
  )
  .output(ListAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
