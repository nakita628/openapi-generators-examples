import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { JsonSuccessBaseSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCallsBigbluebuttonCreate: t.procedure
    .input(v.object({ meeting_name: v.string(), voice_only: v.optional(v.boolean()) }))
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              url: v.pipe(
                v.string(),
                v.description('The URL for the BigBlueButton video call.\n'),
                v.metadata({
                  examples: [
                    '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&name=%22your_meeting_name%22&checksum=%22somechecksum%22',
                  ],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: '/calls/bigbluebutton/join?meeting_id=%22zulip-something%22&password=%22something%22&checksum=%22somechecksum%22',
              },
            ],
          }),
        ),
      ]),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsNextcloudTalkCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              url: v.pipe(
                v.string(),
                v.description('The URL for the Nextcloud Talk conversation.\n'),
                v.metadata({
                  examples: ['https://nextcloud.example.com/index.php/call/abc123xyz'],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://nextcloud.example.com/index.php/call/abc123xyz',
              },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsWebexCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              url: v.pipe(
                v.string(),
                v.description('The URL for the Webex meeting.\n'),
                v.metadata({
                  examples: [
                    'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
                  ],
                }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://xxkk-7xpz.webex.com/xxkk-7xpz/j.php?MTID=mebb3ba1f366f683bcaec9d32773ce034',
              },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsGoogleMeetCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              url: v.pipe(
                v.string(),
                v.description('The URL for the Google Meet video call.\n'),
                v.metadata({ examples: ['https://meet.google.com/abc-mnop-xyz'] }),
              ),
            }),
          ),
          v.metadata({
            examples: [{ msg: '', result: 'success', url: 'https://meet.google.com/abc-mnop-xyz' }],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsConstructorgroupsCreate: t.procedure
    .output(
      v.intersect([
        JsonSuccessBaseSchema,
        v.pipe(
          v.partial(
            v.strictObject({
              result: v.any(),
              msg: v.any(),
              ignored_parameters_unsupported: v.any(),
              url: v.pipe(
                v.string(),
                v.description('The URL for the Constructor Groups video call.\n'),
                v.metadata({ examples: ['https://example.constructor.app/groups/room/room-123'] }),
              ),
            }),
          ),
          v.metadata({
            examples: [
              {
                msg: '',
                result: 'success',
                url: 'https://example.constructor.app/groups/room/room-123',
              },
            ],
          }),
        ),
      ]),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
