import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeviceInviteSchema } from '../components'

const t = initTRPC.create()

export const deviceInvitesRouter = t.router({
  getDeviceInvitesDeviceInviteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })))
    .output(Schema.toStandardSchemaV1(DeviceInviteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceInvitesDeviceInviteId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesDeviceInviteIdResend: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ deviceInviteId: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          invite: Schema.String.annotate({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            jsonSchemaExamples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          device: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The `nodeId` for the device.\n',
                  jsonSchemaExamples: ['12346'],
                }),
              ),
              os: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The operating system that the device is running.\n',
                  jsonSchemaExamples: ['iOS'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the device.\n',
                  jsonSchemaExamples: ['my-phone'],
                }),
              ),
              fqdn: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                  jsonSchemaExamples: ['my-phone.something.ts.net'],
                }),
              ),
              ipv4: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The IPv4 address of the device.\n',
                  jsonSchemaExamples: ['100.x.y.z'],
                }),
              ),
              ipv6: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The IPv6 address of the device.\n',
                  jsonSchemaExamples: ['fd7a:115c:x::y:z'],
                }),
              ),
              includeExitNode: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                  jsonSchemaExamples: [false],
                }),
              ),
            }).annotate({ description: 'Information about the device being shared.\n' }),
          ),
          sharer: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the user who created the share invite.\n',
                  jsonSchemaExamples: ['22012'],
                }),
              ),
              displayName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The display name of the user who created the share invite.\n',
                  jsonSchemaExamples: ['Some User'],
                }),
              ),
              loginName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The email address of the user who created the share invite.\n',
                  jsonSchemaExamples: ['someuser@example.com'],
                }),
              ),
              profilePicURL: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The profile pic URL for the user who created the share invite.\n',
                  jsonSchemaExamples: [''],
                }),
              ),
            }).annotate({ description: 'The user who create the device share invite.\n' }),
          ),
          acceptedBy: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The ID of the user who accepted the share invite.\n',
                  jsonSchemaExamples: ['33233'],
                }),
              ),
              displayName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The display name of the user who accepted the share invite.\n',
                  jsonSchemaExamples: ['Another User'],
                }),
              ),
              loginName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The email address of the user who accepted the share invite.\n',
                  jsonSchemaExamples: ['anotheruser@example2.com'],
                }),
              ),
              profilePicURL: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The profile pic URL for the user who accepted the share invite.\n',
                  jsonSchemaExamples: [''],
                }),
              ),
            }).annotate({ description: 'The user accepting the device share invite.\n' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
