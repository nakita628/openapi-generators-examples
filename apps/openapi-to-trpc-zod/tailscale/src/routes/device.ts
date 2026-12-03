import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DeviceInviteSchema,
  DevicePostureAttributesSchema,
  DeviceRoutesSchema,
  DeviceSchema,
} from '../components'

const t = initTRPC.create()

export const deviceRouter = t.router({
  getDeviceDeviceId: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        fields: z
          .enum(['all', 'default'])
          .meta({ examples: ['all'] })
          .exactOptional(),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceId: t.procedure.input(z.object({ deviceId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeviceDeviceIdExpire: t.procedure.input(z.object({ deviceId: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeviceDeviceIdRoutes: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(DeviceRoutesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdRoutes: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        routes: z
          .array(z.string())
          .meta({
            description: 'The new list of enabled subnet routes.\n',
            examples: [['10.0.0.0/16', '192.168.1.0/24']],
          })
          .exactOptional(),
      }),
    )
    .output(DeviceRoutesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAuthorized: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        authorized: z
          .boolean()
          .meta({
            description:
              '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdName: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        name: z
          .string()
          .meta({
            description:
              'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
            examples: ['dev-server'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdTags: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        tags: z
          .array(z.string())
          .meta({
            description: 'The new list of tags for the device.\n',
            examples: [['tag:foo', 'tag:bar']],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdKey: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        keyExpiryDisabled: z
          .boolean()
          .meta({
            description:
              "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
            examples: [true],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdIp: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        ipv4: z
          .string()
          .meta({
            description: 'The new IPv4 address for the device.\n',
            examples: ['100.80.0.1'],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdAttributes: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(DevicePostureAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        attributeKey: z.string().max(128),
        value: z
          .union([z.string(), z.number(), z.boolean()])
          .meta({
            description:
              'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
            examples: ['my_value'],
          })
          .exactOptional(),
        expiry: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
            examples: ['2022-12-01T05:23:30Z'],
          })
          .exactOptional(),
        comment: z
          .string()
          .max(200)
          .meta({
            description:
              'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
          })
          .exactOptional(),
      }),
    )
    .output(DevicePostureAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(z.object({ deviceId: z.string(), attributeKey: z.string().max(128) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdDeviceInvites: t.procedure
    .input(z.object({ deviceId: z.string() }))
    .output(
      z.array(DeviceInviteSchema).meta({
        examples: [
          [
            {
              id: '12345',
              created: '2024-05-08T20:19:51.777861756Z',
              tailnetId: 59954,
              deviceId: 11055,
              sharerId: 22011,
              allowExitNode: true,
              email: 'user@example.com',
              lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
              inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
              accepted: false,
            },
            {
              id: '12346',
              created: '2024-04-03T21:38:49.333829261Z',
              tailnetId: 59954,
              deviceId: 11055,
              sharerId: 22012,
              inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
              accepted: true,
              acceptedBy: { id: 33223, loginName: 'someone@example.com', profilePicUrl: '' },
            },
          ],
        ],
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdDeviceInvites: t.procedure
    .input(
      z.object({
        deviceId: z.string(),
        body: z.array(
          z.object({
            multiUse: z
              .boolean()
              .meta({
                description:
                  'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
                examples: [false],
              })
              .exactOptional(),
            allowExitNode: z
              .boolean()
              .meta({
                description:
                  'Whether the invited user can use the device as an exit node when it advertises as one.\n',
                examples: [false],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({
                description:
                  "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
                examples: ['user@example.com'],
              })
              .exactOptional(),
          }),
        ),
      }),
    )
    .output(
      z.array(DeviceInviteSchema).meta({
        examples: [
          [
            {
              id: '12345',
              created: '2024-05-08T20:19:51.777861756Z',
              tailnetId: 59954,
              deviceId: 11055,
              sharerId: 22011,
              allowExitNode: true,
              email: 'user@example.com',
              lastEmailSentAt: '2024-05-08T20:19:51.777861756Z',
              inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
              accepted: false,
            },
            {
              id: '12346',
              created: '2024-04-03T21:38:49.333829261Z',
              tailnetId: 59954,
              deviceId: 11055,
              sharerId: 22012,
              inviteUrl: 'https://login.tailscale.com/admin/invite/<code>',
              accepted: false,
            },
          ],
        ],
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
