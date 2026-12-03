import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({ InstanceId: z.string().min(1).max(100), ContactId: z.string().min(1).max(256) }),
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
    z.object({
      InstanceId: z.string().min(1).max(100),
      ContactId: z.string().min(1).max(256),
      Name: z
        .string()
        .min(0)
        .max(512)
        .meta({ description: 'The name of the contact.' })
        .exactOptional(),
      Description: z
        .string()
        .min(0)
        .max(4096)
        .meta({ description: 'The description of the contact.' })
        .exactOptional(),
      References: z
        .record(z.string(), ReferenceSchema)
        .meta({
          description:
            'Well-formed data on contact, shown to agents on Contact Control Panel (CCP).',
        })
        .exactOptional(),
    }),
  )
  .output(UpdateContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
