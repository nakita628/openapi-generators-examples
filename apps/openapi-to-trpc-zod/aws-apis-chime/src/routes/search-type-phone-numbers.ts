import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { SearchAvailablePhoneNumbersResponseSchema } from '../components'

const t = initTRPC.create()

export const searchTypePhoneNumbersRouter = t.router({
  getSearchTypePhoneNumbers: t.procedure
    .input(
      z.object({
        'area-code': z.string().exactOptional(),
        city: z.string().exactOptional(),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        state: z.string().exactOptional(),
        'toll-free-prefix': z
          .string()
          .regex(/^8(00|33|44|55|66|77|88)$/)
          .length(3)
          .exactOptional(),
        'phone-number-type': z.enum(['Local', 'TollFree']).exactOptional(),
        'max-results': z.int().min(1).max(500).exactOptional(),
        'next-token': z.string().exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        type: z.literal('phone-numbers'),
      }),
    )
    .output(SearchAvailablePhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
