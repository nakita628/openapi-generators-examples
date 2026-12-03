import { os } from '@orpc/server'
import * as v from 'valibot'

export const patchLiveMeetingsMeetingIdEvents = os
  .route({
    method: 'PATCH',
    path: '/live_meetings/{meetingId}/events',
    tags: ['Meetings'],
    summary: 'Use in-Meeting recording controls',
    description:
      'Use this API to control the [in-meeting](https://support.zoom.us/hc/en-us/articles/360021921032-In-Meeting-Controls) **recording features** such as starting a recording, stopping a recording, pausing a recording, and resuming a recording. This API only works for Cloud Recordings and not for local recordings.\n\n\n**Prerequisite:**\n* The meeting must be a live meeting.\n* Cloud Recording must be enabled.\n* The user using this API must either be the host or alternative host of the meeting.\n\n**Scopes:** `meeting:write`, `meeting:write:admin`, `meeting:master`',
    successStatus: 202,
    successDescription: '**HTTP Status:** `202` **Accepted**\nRequest processed successfully.',
  })
  .input(
    v.object({
      meetingId: v.string(),
      method: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The method that you would like to control. The value of this field can be one of the following:\n* `recording.start`: Provide this value if you would like to start the recording.<br><br>\n* `recording.stop`: Provide this value if you would like to stop the recording.<br><br>\n* `recording.pause`: Provide this value if you would like to pause the recording.<br><br>\n* `recording.resume`: Provide this value if you would like to resume the recording that was previously paused.\n\n\n\n',
          ),
        ),
      ),
    }),
  )
  .output(v.any())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
