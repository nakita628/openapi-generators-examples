import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApiResponseListPublishedWrittenQuestionSchema } from '../components'

const t = initTRPC.create()

export const EarlyDayMotionsRouter = t.router({
  getEarlyDayMotionsList: t.procedure
    .input(
      z.object({
        'parameters.edmIds': z.array(z.int32()).exactOptional(),
        'parameters.uINWithAmendmentSuffix': z.string().exactOptional(),
        'parameters.searchTerm': z.string().exactOptional(),
        'parameters.currentStatusDateStart': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.currentStatusDateEnd': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.isPrayer': z.boolean().exactOptional(),
        'parameters.memberId': z.int32().exactOptional(),
        'parameters.includeSponsoredByMember': z.boolean().exactOptional(),
        'parameters.tabledStartDate': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.tabledEndDate': z.iso.datetime({ offset: true }).exactOptional(),
        'parameters.statuses': z.array(z.enum(['Published', 'Withdrawn'])).exactOptional(),
        'parameters.orderBy': z
          .enum([
            'DateTabledAsc',
            'DateTabledDesc',
            'TitleAsc',
            'TitleDesc',
            'SignatureCountAsc',
            'SignatureCountDesc',
          ])
          .exactOptional(),
        'parameters.skip': z.int32().exactOptional(),
        'parameters.take': z.int32().exactOptional(),
      }),
    )
    .output(ApiResponseListPublishedWrittenQuestionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
