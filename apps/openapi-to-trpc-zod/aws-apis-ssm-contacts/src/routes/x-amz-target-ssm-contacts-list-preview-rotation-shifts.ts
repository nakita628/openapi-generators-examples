import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  DateTimeSchema,
  ListPreviewRotationShiftsResultSchema,
  OverrideListSchema,
  RecurrenceSettingsSchema,
  RotationPreviewMemberListSchema,
  TimeZoneIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSSMContactsListPreviewRotationShiftsRouter = t.router({
  postXAmzTargetSSMContactsListPreviewRotationShifts: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
