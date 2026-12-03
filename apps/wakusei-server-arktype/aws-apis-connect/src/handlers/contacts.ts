import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DescribeContactResponseSchema,
  ReferenceSchema,
  UpdateContactResponseSchema,
} from '../components'

export const getContactsInstanceIdContactId = os
  .route({
    method: 'GET',
    path: '/contacts/{InstanceId}/{ContactId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Describes the specified contact. </p> <important> <p>Contact information remains available in Amazon Connect for 24 months, and then it is deleted.</p> <p>Only data from November 12, 2021, and later is returned by this API.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
    }),
  )
  .output(DescribeContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postContactsInstanceIdContactId = os
  .route({
    method: 'POST',
    path: '/contacts/{InstanceId}/{ContactId}',
    description:
      '<p>This API is in preview release for Amazon Connect and is subject to change.</p> <p>Adds or updates user-defined contact information associated with the specified contact. At least one field to be updated must be present in the request.</p> <important> <p>You can add or update user-defined contact information for both ongoing and completed contacts.</p> </important>',
    successDescription: 'Success',
  })
  .input(
    type({
      InstanceId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      ContactId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
      'Name?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('The name of the contact.'),
      'Description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
        .describe('The description of the contact.'),
      'References?': type({ '[string]': ReferenceSchema }).describe(
        'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
      ),
    }),
  )
  .output(UpdateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
