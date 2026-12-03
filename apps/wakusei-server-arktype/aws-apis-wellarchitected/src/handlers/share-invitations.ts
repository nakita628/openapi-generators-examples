import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListShareInvitationsOutputSchema, UpdateShareInvitationOutputSchema } from '../components'

export const getShareInvitations = os
  .route({
    method: 'GET',
    path: '/shareInvitations',
    description: 'List the workload invitations.',
    successDescription: 'Success',
  })
  .input(
    type({
      'WorkloadNamePrefix?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'An optional string added to the beginning of each workload name returned in the results.',
        ),
      'LensNamePrefix?': type('string').narrow(
        (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
      ),
      'ShareResourceType?': type("'WORKLOAD' | 'LENS'"),
      'NextToken?': type('string').describe(
        'The token to use to retrieve the next set of results.',
      ),
      'MaxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 50'),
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
    type({
      ShareInvitationId: type('string').and(/[0-9a-f]{32}/),
      ShareInvitationAction: type("'ACCEPT' | 'REJECT'").describe(
        'Share invitation action taken by contributor.',
      ),
    }),
  )
  .output(UpdateShareInvitationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
