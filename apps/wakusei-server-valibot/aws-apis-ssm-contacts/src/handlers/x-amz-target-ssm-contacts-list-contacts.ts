import { os } from '@orpc/server'
import * as v from 'valibot'
import { ContactAliasSchema, ContactTypeSchema, ListContactsResultSchema } from '../components'

export const postXAmzTargetSSMContactsListContacts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListContacts',
    description: 'Lists all contacts and escalation plans in Incident Manager.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      AliasPrefix: v.optional(
        v.intersect([
          ContactAliasSchema,
          v.pipe(
            v.any(),
            v.description(
              "Used to list only contacts who's aliases start with the specified prefix.",
            ),
          ),
        ]),
      ),
      Type: v.optional(
        v.intersect([
          ContactTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The type of contact. A contact is type <code>PERSONAL</code> and an escalation plan is type <code>ESCALATION</code>.',
            ),
          ),
        ]),
      ),
    }),
  )
  .output(ListContactsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
