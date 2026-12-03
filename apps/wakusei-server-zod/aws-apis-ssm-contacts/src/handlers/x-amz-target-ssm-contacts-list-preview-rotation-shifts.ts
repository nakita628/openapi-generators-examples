import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      RotationStartTime: z
        .intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description:
                'The date and time a rotation would begin. The first shift is calculated from this date and time.',
            }),
        )
        .exactOptional(),
      StartTime: z
        .intersection(
          DateTimeSchema,
          z
            .any()
            .meta({
              description:
                'Used to filter the range of calculated shifts before sending the response back to the user. ',
            }),
        )
        .exactOptional(),
      EndTime: z.intersection(
        DateTimeSchema,
        z.any().meta({ description: 'The date and time a rotation shift would end.' }),
      ),
      Members: z.intersection(
        RotationPreviewMemberListSchema,
        z.any().meta({ description: 'The contacts that would be assigned to a rotation.' }),
      ),
      TimeZoneId: z.intersection(
        TimeZoneIdSchema,
        z
          .any()
          .meta({
            description:
              'The time zone the rotation’s activity would be based on, in Internet Assigned Numbers Authority (IANA) format. For example: "America/Los_Angeles", "UTC", or "Asia/Seoul". ',
          }),
      ),
      Recurrence: z.intersection(
        RecurrenceSettingsSchema,
        z
          .any()
          .meta({
            description:
              'Information about how long a rotation would last before restarting at the beginning of the shift order.',
          }),
      ),
      Overrides: z
        .intersection(
          OverrideListSchema,
          z
            .any()
            .meta({
              description: 'Information about changes that would be made in a rotation override.',
            }),
        )
        .exactOptional(),
    }),
  )
  .output(ListPreviewRotationShiftsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
