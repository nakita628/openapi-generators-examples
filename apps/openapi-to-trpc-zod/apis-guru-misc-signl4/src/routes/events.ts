import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  EventParameterInfoSchema,
  EventStatusCodesSchema,
  OverviewEventPagedResultsPublicSchema,
  OverviewEventSchema,
  PagedResultsPublicContinuationTokenSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  postEventsPaged: t.procedure
    .input(
      z.object({
        maxResults: z.int32().exactOptional(),
        continuationToken: PagedResultsPublicContinuationTokenSchema.exactOptional(),
        eventStatusCode: EventStatusCodesSchema.exactOptional(),
        maxCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        minCreationDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        modifiedSince: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        teamId: z.string().nullable().exactOptional(),
        textToSearch: z.string().nullable().exactOptional(),
      }),
    )
    .output(OverviewEventPagedResultsPublicSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdOverview: t.procedure
    .input(z.object({ eventId: z.string() }))
    .output(OverviewEventSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsEventIdParameters: t.procedure
    .input(z.object({ eventId: z.string() }))
    .output(z.array(EventParameterInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
