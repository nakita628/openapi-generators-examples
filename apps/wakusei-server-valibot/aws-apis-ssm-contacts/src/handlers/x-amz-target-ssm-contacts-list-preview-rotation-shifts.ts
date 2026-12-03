import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  DateTimeSchema,
  ListPreviewRotationShiftsResultSchema,
  OverrideListSchema,
  RecurrenceSettingsSchema,
  RotationPreviewMemberListSchema,
  TimeZoneIdSchema,
} from '../components'

export const postXAmzTargetSSMContactsListPreviewRotationShifts = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SSMContacts.ListPreviewRotationShifts',
    description:
      '<p>Returns a list of shifts based on rotation configuration parameters.</p> <note> <p>The Incident Manager primarily uses this operation to populate the <b>Preview</b> calendar. It is not typically run by end users.</p> </note>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      RotationStartTime: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The date and time a rotation would begin. The first shift is calculated from this date and time.',
            ),
          ),
        ]),
      ),
      StartTime: v.optional(
        v.intersect([
          DateTimeSchema,
          v.pipe(
            v.any(),
            v.description(
              'Used to filter the range of calculated shifts before sending the response back to the user. ',
            ),
          ),
        ]),
      ),
      EndTime: v.intersect([
        DateTimeSchema,
        v.pipe(v.any(), v.description('The date and time a rotation shift would end.')),
      ]),
      Members: v.intersect([
        RotationPreviewMemberListSchema,
        v.pipe(v.any(), v.description('The contacts that would be assigned to a rotation.')),
      ]),
      TimeZoneId: v.intersect([
        TimeZoneIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
          ),
        ),
      ]),
      Recurrence: v.intersect([
        RecurrenceSettingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'Information about how long a rotation would last before restarting at the beginning of the shift order.',
          ),
        ),
      ]),
      Overrides: v.optional(
        v.intersect([
          OverrideListSchema,
          v.pipe(
            v.any(),
            v.description('Information about changes that would be made in a rotation override.'),
          ),
        ]),
      ),
    }),
  )
  .output(ListPreviewRotationShiftsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
