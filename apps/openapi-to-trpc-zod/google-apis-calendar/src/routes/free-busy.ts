import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { FreeBusyRequestItemSchema, FreeBusyResponseSchema } from '../components'

const t = initTRPC.create()

export const freeBusyRouter = t.router({
  postFreeBusy: t.procedure
    .input(
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.boolean().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        calendarExpansionMax: z
          .int32()
          .meta({
            description:
              'Maximal number of calendars for which FreeBusy information is to be provided. Optional. Maximum value is 50.',
          })
          .exactOptional(),
        groupExpansionMax: z
          .int32()
          .meta({
            description:
              'Maximal number of calendar identifiers to be provided for a single group. Optional. An error is returned for a group with more members than this value. Maximum value is 100.',
          })
          .exactOptional(),
        items: z
          .array(FreeBusyRequestItemSchema)
          .meta({ description: 'List of calendars and/or groups to query.' })
          .exactOptional(),
        timeMax: z.iso
          .datetime({ offset: true })
          .meta({ description: 'The end of the interval for the query formatted as per RFC3339.' })
          .exactOptional(),
        timeMin: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The start of the interval for the query formatted as per RFC3339.',
          })
          .exactOptional(),
        timeZone: z
          .string()
          .default('UTC')
          .meta({ description: 'Time zone used in the response. Optional. The default is UTC.' })
          .exactOptional(),
      }),
    )
    .output(FreeBusyResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
