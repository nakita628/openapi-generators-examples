import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.object({
        deviceId: v.string(),
        fields: v.optional(
          v.pipe(v.picklist(['all', 'default']), v.metadata({ examples: ['all'] })),
        ),
      }),
    )
    .output(DeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceId: t.procedure.input(v.object({ deviceId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postDeviceDeviceIdExpire: t.procedure.input(v.object({ deviceId: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getDeviceDeviceIdRoutes: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(DeviceRoutesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdRoutes: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        routes: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The new list of enabled subnet routes.\n'),
            v.metadata({ examples: [['10.0.0.0/16', '192.168.1.0/24']] }),
          ),
        ),
      }),
    )
    .output(DeviceRoutesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAuthorized: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        authorized: v.pipe(
          v.boolean(),
          v.description(
            '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdName: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        name: v.pipe(
          v.string(),
          v.description(
            'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
          ),
          v.metadata({ examples: ['dev-server'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdTags: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        tags: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The new list of tags for the device.\n'),
            v.metadata({ examples: [['tag:foo', 'tag:bar']] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdKey: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        keyExpiryDisabled: v.pipe(
          v.boolean(),
          v.description(
            "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
          ),
          v.metadata({ examples: [true] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdIp: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        ipv4: v.pipe(
          v.string(),
          v.description('The new IPv4 address for the device.\n'),
          v.metadata({ examples: ['100.80.0.1'] }),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdAttributes: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(DevicePostureAttributesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        attributeKey: v.pipe(v.string(), v.maxCodePoints(128)),
        value: v.optional(
          v.pipe(
            v.union([v.string(), v.number(), v.boolean()]),
            v.description(
              'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
            ),
            v.metadata({ examples: ['my_value'] }),
          ),
        ),
        expiry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
            ),
            v.metadata({ examples: ['2022-12-01T05:23:30Z'] }),
          ),
        ),
        comment: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(200)),
            v.description(
              'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
            ),
          ),
        ),
      }),
    )
    .output(DevicePostureAttributesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      v.object({ deviceId: v.string(), attributeKey: v.pipe(v.string(), v.maxCodePoints(128)) }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdDeviceInvites: t.procedure
    .input(v.object({ deviceId: v.string() }))
    .output(
      v.pipe(
        v.array(DeviceInviteSchema),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdDeviceInvites: t.procedure
    .input(
      v.object({
        deviceId: v.string(),
        body: v.array(
          v.partial(
            v.object({
              multiUse: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
              allowExitNode: v.pipe(
                v.boolean(),
                v.description(
                  'Whether the invited user can use the device as an exit node when it advertises as one.\n',
                ),
                v.metadata({ examples: [false] }),
              ),
              email: v.pipe(
                v.string(),
                v.description(
                  "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
                ),
                v.metadata({ examples: ['user@example.com'] }),
              ),
            }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(DeviceInviteSchema),
        v.metadata({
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
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
