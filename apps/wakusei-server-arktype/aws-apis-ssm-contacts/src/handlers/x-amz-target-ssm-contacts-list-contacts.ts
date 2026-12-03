import { os } from '@orpc/server'
import { type } from 'arktype'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

export const postXAmzTargetSSMContactsListContacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContacts',
    description: 'Lists all contacts and escalation plans in Incident Manager.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'AliasPrefix?': type(ContactAliasSchema).and(
        type('unknown').describe(
          "Used to list only contacts who's aliases start with the specified prefix.",
        ),
      ),
      'Type?': type(ContactTypeSchema).and(
        type('unknown').describe(
          'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
        ),
      ),
    }),
  )
  .output(ListContactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
