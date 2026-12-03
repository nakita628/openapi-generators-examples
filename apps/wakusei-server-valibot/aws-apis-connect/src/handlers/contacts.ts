import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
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
    v.object({
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
      ContactId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
          v.description('The name of the contact.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(4096)),
          v.description('The description of the contact.'),
        ),
      ),
      References: v.optional(
        v.pipe(
          v.record(v.string(), ReferenceSchema),
          v.description(
            'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
          ),
        ),
      ),
    }),
  )
  .output(UpdateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
