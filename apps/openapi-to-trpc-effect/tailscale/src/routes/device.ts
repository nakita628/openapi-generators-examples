import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          fields: Schema.optionalKey(
            Schema.Literals(['all', 'default']).annotate({ jsonSchemaExamples: ['all'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdExpire: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdRoutes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeviceRoutesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdRoutes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          routes: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The new list of enabled subnet routes.\n',
              jsonSchemaExamples: [['10.0.0.0/16', '192.168.1.0/24']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeviceRoutesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAuthorized: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          authorized: Schema.Boolean.annotate({
            description:
              '- If `true`, authorize a new device or re-authorize a previously deauthorized device.\n- If `false`, deauthorize an authorized device.\n',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          name: Schema.String.annotate({
            description:
              'The new name for the device.\n\nThis can be provided as either the fully qualified domain name for the device (e.g. "nodename.your-domain.ts.net")\nor just the base name (e.g. "nodename").\n\nIf `name` is unset or provided empty, the device\'s name is reset to be\ngenerated from its OS hostname.\n',
            jsonSchemaExamples: ['dev-server'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          tags: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'The new list of tags for the device.\n',
              jsonSchemaExamples: [['tag:foo', 'tag:bar']],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          keyExpiryDisabled: Schema.Boolean.annotate({
            description:
              "- If `true`, disable the device's key expiry. The original key expiry time is still maintained. Upon re-enabling, the key will expire at that original time.\n- If `false`, enable the device's key expiry. Sets the key to expire at the original expiry time prior to disabling. The key may already have expired. In that case, the device must be re-authenticated.\n",
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdIp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          ipv4: Schema.String.annotate({
            description: 'The new IPv4 address for the device.\n',
            jsonSchemaExamples: ['100.80.0.1'],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdAttributes: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DevicePostureAttributesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          attributeKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
          value: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Number, Schema.Boolean]).annotate({
              description:
                'A value can be either a string, number or boolean.\n\nA string value can have a maximum length of 50 characters,\nand can only contain letters, numbers, underscores, and periods.\n\nA number value is an integer and must be a JSON safe number (up to 2^53 - 1).\n',
              jsonSchemaExamples: ['my_value'],
            }),
          ),
          expiry: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'An optional expiry time for a given posture attribute. If set, Tailscale\nwill automatically remove the attribute within a few minutes after the specified\ntime.\n',
              jsonSchemaExamples: ['2022-12-01T05:23:30Z'],
            }),
          ),
          comment: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 200, {
                expected: 'a string of at most 200 characters',
              }),
            ).annotate({
              description:
                'An optional comment indicating a reason why an attribute is set,\nwhich will be added to the audit log.\n',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DevicePostureAttributesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceDeviceIdAttributesAttributeKey: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          attributeKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDeviceDeviceIdDeviceInvites: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceId: Schema.String })))
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(DeviceInviteSchema).annotate({
          jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          deviceId: Schema.String,
          body: Schema.Array(
            Schema.Struct({
              multiUse: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the invite can be accepted more than once.\nWhen set to `true`, it results in an invite that can be accepted up to 1,000 times.\n',
                  jsonSchemaExamples: [false],
                }),
              ),
              allowExitNode: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the invited user can use the device as an exit node when it advertises as one.\n',
                  jsonSchemaExamples: [false],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The email to send the created invite to.\nIf not set, the endpoint generates and returns an invite URL (but doesn't send it out).\n",
                  jsonSchemaExamples: ['user@example.com'],
                }),
              ),
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(DeviceInviteSchema).annotate({
          jsonSchemaExamples: [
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
