import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ReportSchema } from '../components'

const t = initTRPC.create()

export const reportsRouter = t.router({
  postReports: t.procedure
    .input(
      v.object({
        client: v.string(),
        option: v.optional(
          v.picklist([
            'ValidatePayload',
            'CheckConnections',
            'SendImmediately',
            'SkipSend',
            'SkipInvalidItems',
          ]),
        ),
        default: v.optional(v.array(v.string())),
        routeTo: v.optional(v.array(v.string())),
      }),
    )
    .output(ReportSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
