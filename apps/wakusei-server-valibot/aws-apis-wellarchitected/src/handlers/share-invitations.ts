import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

export const getShareInvitations = os
  .route({
    method: 'GET',
    path: '/shareInvitations',
    description: 'List the workload invitations.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      WorkloadNamePrefix: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(100)),
          v.description(
            'An optional string added to the beginning of each workload name returned in the results.',
          ),
        ),
      ),
      LensNamePrefix: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
      ShareResourceType: v.optional(v.picklist(['WORKLOAD', 'LENS'])),
      NextToken: v.optional(
        v.pipe(v.string(), v.description('The token to use to retrieve the next set of results.')),
      ),
      MaxResults: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
      ),
    }),
  )
  .output(ListShareInvitationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchShareInvitationsShareInvitationId = os
  .route({
    method: 'PATCH',
    path: '/shareInvitations/{ShareInvitationId}',
    description:
      '<p>Update a workload or custom lens share invitation.</p> <note> <p>This API operation can be called independently of any resource. Previous documentation implied that a workload ARN must be specified.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      ShareInvitationId: v.pipe(v.string(), v.regex(/[0-9a-f]{32}/)),
      ShareInvitationAction: v.pipe(
        v.picklist(['ACCEPT', 'REJECT']),
        v.description('Share invitation action taken by contributor.'),
      ),
    }),
  )
  .output(UpdateShareInvitationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
