import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCallsBigbluebuttonCreate: t.procedure
    .input(z.object({ meeting_name: z.string(), voice_only: z.boolean().exactOptional() }))
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The URL for the BigBlueButton video call.\n',
                examples: [
                  '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
                ],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
              },
            ],
          }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsNextcloudTalkCreate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The URL for the Nextcloud Talk conversation.\n',
                examples: ['https://nextcloud.example.com/index.php/call/abc123xyz'],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsWebexCreate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The URL for the Webex meeting.\n',
                examples: [
                  'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
                ],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsGoogleMeetCreate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The URL for the Google Meet video call.\n',
                examples: ['https://meet.google.com/abc-mnop-xyz'],
              })
              .exactOptional(),
          })
          .meta({
            examples: [{ msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' }],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsConstructorgroupsCreate: t.procedure
    .output(
      z.intersection(
        JsonSuccessBaseSchema,
        z
          .strictObject({
            result: z.any().exactOptional(),
            msg: z.any().exactOptional(),
            ignored_parameters_unsupported: z.any().exactOptional(),
            url: z
              .string()
              .meta({
                description: 'The URL for the Constructor Groups video call.\n',
                examples: ['https://example.constructor.app/groups/room/room-123'],
              })
              .exactOptional(),
          })
          .meta({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://example.constructor.app/groups/room/room-123',
              },
            ],
          }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
