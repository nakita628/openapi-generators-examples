import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      OrganizationId: z.intersection(
        OrganizationIdSchema,
        z
          .any()
          .meta({
            description: 'The identifier for the organization under which the entity exists.',
          }),
      ),
      EntityId: z.intersection(
        WorkMailIdentifierSchema,
        z
          .any()
          .meta({ description: 'The identifier for the entity for which to list the aliases.' }),
      ),
    }),
  )
  .output(ListAliasesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
