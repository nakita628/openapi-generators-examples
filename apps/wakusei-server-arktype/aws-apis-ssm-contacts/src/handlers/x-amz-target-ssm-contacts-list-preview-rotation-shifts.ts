import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      'RotationStartTime?': type(DateTimeSchema).and(
        type('unknown').describe(
          'The date and time a rotation would begin. The first shift is calculated from this date and time.',
        ),
      ),
      'StartTime?': type(DateTimeSchema).and(
        type('unknown').describe(
          'Used to filter the range of calculated shifts before sending the response back to the user. ',
        ),
      ),
      EndTime: type(DateTimeSchema).and(
        type('unknown').describe('The date and time a rotation shift would end.'),
      ),
      Members: type(RotationPreviewMemberListSchema).and(
        type('unknown').describe('The contacts that would be assigned to a rotation.'),
      ),
      TimeZoneId: type(TimeZoneIdSchema).and(
        type('unknown').describe(
          'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
        ),
      ),
      Recurrence: type(RecurrenceSettingsSchema).and(
        type('unknown').describe(
          'Information about how long a rotation would last before restarting at the beginning of the shift order.',
        ),
      ),
      'Overrides?': type(OverrideListSchema).and(
        type('unknown').describe(
          'Information about changes that would be made in a rotation override.',
        ),
      ),
    }),
  )
  .output(ListPreviewRotationShiftsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
