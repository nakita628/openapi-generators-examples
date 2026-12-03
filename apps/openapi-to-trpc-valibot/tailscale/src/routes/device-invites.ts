import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DeviceInviteSchema } from '../components'

const t = initTRPC.create()

export const deviceInvitesRouter = t.router({
  getDeviceInvitesDeviceInviteId: t.procedure
    .input(v.object({ deviceInviteId: v.string() }))
    .output(DeviceInviteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDeviceInvitesDeviceInviteId: t.procedure
    .input(v.object({ deviceInviteId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesDeviceInviteIdResend: t.procedure
    .input(v.object({ deviceInviteId: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDeviceInvitesAccept: t.procedure
    .input(
      v.object({
        invite: v.pipe(
          v.string(),
          v.description(
            'The URL of the invite (in the form `https://login.tailscale.com/admin/invite/{code}`) or the `{code}` component of the URL.\n',
          ),
          v.metadata({ examples: ['https://login.tailscale.com/admin/invite/xxxxxx'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          device: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The `nodeId` for the device.\n'),
                  v.metadata({ examples: ['12346'] }),
                ),
                os: v.pipe(
                  v.string(),
                  v.description('The operating system that the device is running.\n'),
                  v.metadata({ examples: ['iOS'] }),
                ),
                name: v.pipe(
                  v.string(),
                  v.description('The name of the device.\n'),
                  v.metadata({ examples: ['my-phone'] }),
                ),
                fqdn: v.pipe(
                  v.string(),
                  v.description(
                    'The MagicDNS name of the device.\nLearn more about MagicDNS at https://tailscale.com/docs/features/magicdns.\n',
                  ),
                  v.metadata({ examples: ['my-phone.something.ts.net'] }),
                ),
                ipv4: v.pipe(
                  v.string(),
                  v.description('The IPv4 address of the device.\n'),
                  v.metadata({ examples: ['100.x.y.z'] }),
                ),
                ipv6: v.pipe(
                  v.string(),
                  v.description('The IPv6 address of the device.\n'),
                  v.metadata({ examples: ['fd7a:115c:x::y:z'] }),
                ),
                includeExitNode: v.pipe(
                  v.boolean(),
                  v.description(
                    'Specifies whether the invited user is able to use the\ndevice as an exit node when the device is advertising as one.\n',
                  ),
                  v.metadata({ examples: [false] }),
                ),
              }),
            ),
            v.description('Information about the device being shared.\n'),
          ),
          sharer: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the user who created the share invite.\n'),
                  v.metadata({ examples: ['22012'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the user who created the share invite.\n'),
                  v.metadata({ examples: ['Some User'] }),
                ),
                loginName: v.pipe(
                  v.string(),
                  v.description('The email address of the user who created the share invite.\n'),
                  v.metadata({ examples: ['someuser@example.com'] }),
                ),
                profilePicURL: v.pipe(
                  v.string(),
                  v.description('The profile pic URL for the user who created the share invite.\n'),
                  v.metadata({ examples: [''] }),
                ),
              }),
            ),
            v.description('The user who create the device share invite.\n'),
          ),
          acceptedBy: v.pipe(
            v.partial(
              v.object({
                id: v.pipe(
                  v.string(),
                  v.description('The ID of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['33233'] }),
                ),
                displayName: v.pipe(
                  v.string(),
                  v.description('The display name of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['Another User'] }),
                ),
                loginName: v.pipe(
                  v.string(),
                  v.description('The email address of the user who accepted the share invite.\n'),
                  v.metadata({ examples: ['anotheruser@example2.com'] }),
                ),
                profilePicURL: v.pipe(
                  v.string(),
                  v.description(
                    'The profile pic URL for the user who accepted the share invite.\n',
                  ),
                  v.metadata({ examples: [''] }),
                ),
              }),
            ),
            v.description('The user accepting the device share invite.\n'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
