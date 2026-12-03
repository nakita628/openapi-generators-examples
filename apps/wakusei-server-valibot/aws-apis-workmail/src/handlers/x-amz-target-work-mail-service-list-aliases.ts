import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the organization under which the entity exists.'),
        ),
      ]),
      EntityId: v.intersect([
        WorkMailIdentifierSchema,
        v.pipe(
          v.any(),
          v.description('The identifier for the entity for which to list the aliases.'),
        ),
      ]),
    }),
  )
  .output(ListAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
