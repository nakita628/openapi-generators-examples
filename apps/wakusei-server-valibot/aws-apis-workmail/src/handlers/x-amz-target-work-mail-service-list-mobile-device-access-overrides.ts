import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  OrganizationIdSchema,
} from '../components'

export const postXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMobileDeviceAccessOverrides',
    description:
      'Lists all the mobile device access overrides for any given combination of WorkMail organization, user, or device.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      OrganizationId: v.intersect([
        OrganizationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The WorkMail organization under which to list mobile device access overrides.',
          ),
        ),
      ]),
      UserId: v.optional(
        v.intersect([
          EntityIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
            ),
          ),
        ]),
      ),
      DeviceId: v.optional(
        v.intersect([
          DeviceIdSchema,
          v.pipe(v.any(), v.description('The mobile device to which the access override applies.')),
        ]),
      ),
    }),
  )
  .output(ListMobileDeviceAccessOverridesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
