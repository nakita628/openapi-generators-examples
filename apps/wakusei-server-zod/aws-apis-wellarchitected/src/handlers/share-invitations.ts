import { os } from '@orpc/server'
import * as z from 'zod'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

export const getShareInvitations = os
  .route({
    method: 'GET',
    path: '/shareInvitations',
    description: 'List the workload invitations.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      WorkloadNamePrefix: z
        .string()
        .max(100)
        .meta({
          description:
            'An optional string added to the beginning of each workload name returned in the results.',
        })
        .exactOptional(),
      LensNamePrefix: z.string().max(100).exactOptional(),
      ShareResourceType: z.enum(['WORKLOAD', 'LENS']).exactOptional(),
      NextToken: z
        .string()
        .meta({ description: 'The token to use to retrieve the next set of results.' })
        .exactOptional(),
      MaxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(50),
        )
        .exactOptional(),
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
    z.object({
      ShareInvitationId: z.string().regex(/[0-9a-f]{32}/),
      ShareInvitationAction: z
        .enum(['ACCEPT', 'REJECT'])
        .meta({ description: 'Share invitation action taken by contributor.' }),
    }),
  )
  .output(UpdateShareInvitationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
