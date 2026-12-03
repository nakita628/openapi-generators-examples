import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const sipTrunkRouter = t.router({
  getSipTrunkNumbers: t.procedure
    .output(
      v.partial(
        v.object({
          phone_numbers: v.array(
            v.partial(
              v.object({
                country: v.pipe(v.string(), v.description('Country ID (example: US)')),
                number: v.pipe(v.string(), v.description('Phone number')),
              }),
            ),
          ),
          total_records: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of records returned.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
