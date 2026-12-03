import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceIdSchema,
  EntityIdentifierSchema,
  ListMobileDeviceAccessOverridesResponseSchema,
  OrganizationIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListMobileDeviceAccessOverridesRouter = t.router({
  postXAmzTargetWorkMailServiceListMobileDeviceAccessOverrides: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description:
                'The WorkMail organization under which to list mobile device access overrides.',
            }),
        ),
        UserId: z
          .intersection(
            EntityIdentifierSchema,
            z
              .any()
              .meta({
                description:
                  '<p>The WorkMail user under which you list the mobile device access overrides. Accepts the following types of user identities:</p> <ul> <li> <p>User ID: <code>12345678-1234-1234-1234-123456789012</code> or <code>S-1-1-12-1234567890-123456789-123456789-1234</code> </p> </li> <li> <p>Email address: <code>user@domain.tld</code> </p> </li> <li> <p>User name: <code>user</code> </p> </li> </ul>',
              }),
          )
          .exactOptional(),
        DeviceId: z
          .intersection(
            DeviceIdSchema,
            z
              .any()
              .meta({ description: 'The mobile device to which the access override applies.' }),
          )
          .exactOptional(),
      }),
    )
    .output(ListMobileDeviceAccessOverridesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
