import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { DeviceInviteSchema } from '../components'

const t = initTRPC.create()

export const deviceInvitesRouter = t.router({
  getDeviceInvitesDeviceInviteId: t.procedure
    .input(z.object({ deviceInviteId: z.string() }))
    .output(DeviceInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceInvitesDeviceInviteId: t.procedure
    .input(z.object({ deviceInviteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesDeviceInviteIdResend: t.procedure
    .input(z.object({ deviceInviteId: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesAccept: t.procedure
    .input(
      z.object({
        invite: z
          .string()
          .meta({
            description:
              'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
            examples: ['https://login.tailscale.com/admin/invite/xxxxxx'],
          }),
      }),
    )
    .output(
      z.object({
        device: z
          .object({
            id: z
              .string()
              .meta({ description: 'The `nodeId` for the device.\n', examples: ['12346'] })
              .exactOptional(),
            os: z
              .string()
              .meta({
                description: 'The operating system that the device is running.\n',
                examples: ['iOS'],
              })
              .exactOptional(),
            name: z
              .string()
              .meta({ description: 'The name of the device.\n', examples: ['my-phone'] })
              .exactOptional(),
            fqdn: z
              .string()
              .meta({
                description:
                  'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                examples: ['my-phone.something.ts.net'],
              })
              .exactOptional(),
            ipv4: z
              .string()
              .meta({ description: 'The IPv4 address of the device.\n', examples: ['100.x.y.z'] })
              .exactOptional(),
            ipv6: z
              .string()
              .meta({
                description: 'The IPv6 address of the device.\n',
                examples: ['fd7a:115c:x::y:z'],
              })
              .exactOptional(),
            includeExitNode: z
              .boolean()
              .meta({
                description:
                  'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                examples: [false],
              })
              .exactOptional(),
          })
          .meta({ description: 'Information about the device being shared.\n' })
          .exactOptional(),
        sharer: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user who created the share invite.\n',
                examples: ['22012'],
              })
              .exactOptional(),
            displayName: z
              .string()
              .meta({
                description: 'The display name of the user who created the share invite.\n',
                examples: ['Some User'],
              })
              .exactOptional(),
            loginName: z
              .string()
              .meta({
                description: 'The email address of the user who created the share invite.\n',
                examples: ['someuser@example.com'],
              })
              .exactOptional(),
            profilePicURL: z
              .string()
              .meta({
                description: 'The profile pic URL for the user who created the share invite.\n',
                examples: [''],
              })
              .exactOptional(),
          })
          .meta({ description: 'The user who create the device share invite.\n' })
          .exactOptional(),
        acceptedBy: z
          .object({
            id: z
              .string()
              .meta({
                description: 'The ID of the user who accepted the share invite.\n',
                examples: ['33233'],
              })
              .exactOptional(),
            displayName: z
              .string()
              .meta({
                description: 'The display name of the user who accepted the share invite.\n',
                examples: ['Another User'],
              })
              .exactOptional(),
            loginName: z
              .string()
              .meta({
                description: 'The email address of the user who accepted the share invite.\n',
                examples: ['anotheruser@example2.com'],
              })
              .exactOptional(),
            profilePicURL: z
              .string()
              .meta({
                description: 'The profile pic URL for the user who accepted the share invite.\n',
                examples: [''],
              })
              .exactOptional(),
          })
          .meta({ description: 'The user accepting the device share invite.\n' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
