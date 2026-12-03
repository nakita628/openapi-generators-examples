import { os } from '@orpc/server'
import * as z from 'zod'
import { ListPageResolutionsResultSchema, SsmContactsArnSchema } from '../components'

export const postXAmzTargetSSMContactsListPageResolutions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPageResolutions',
    description:
      'Returns the resolution path of an engagement. For example, the escalation plan engaged in an incident might target an on-call schedule that includes several contacts in a rotation, but just one contact on-call when the incident starts. The resolution path indicates the hierarchy of <i>escalation plan &gt; on-call schedule &gt; contact</i>.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      NextToken: z.string().exactOptional(),
      PageId: z.intersection(
        SsmContactsArnSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the contact engaged for the incident.',
          }),
      ),
    }),
  )
  .output(ListPageResolutionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
