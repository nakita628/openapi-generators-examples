import { os } from '@orpc/server'
import * as z from 'zod'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

export const postXAmzTargetSSMContactsListContacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContacts',
    description: 'Lists all contacts and escalation plans in Incident Manager.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AliasPrefix: z
        .intersection(
          ContactAliasSchema,
          z
            .any()
            .meta({
              description:
                "Used to list only contacts who's aliases start with the specified prefix.",
            }),
        )
        .exactOptional(),
      Type: z
        .intersection(
          ContactTypeSchema,
          z
            .any()
            .meta({
              description:
                'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListContactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
