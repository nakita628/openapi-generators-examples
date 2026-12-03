import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { WindowsHostingDetailSchema, WindowsHostingSchema } from '../components'

const t = initTRPC.create()

export const windowshostingsRouter = t.router({
  getWindowshostings: t.procedure
    .input(
      v.partial(
        v.object({
          skip: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The number of items to skip in the resultset.'),
          ),
          take: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
            ),
          ),
        }),
      ),
    )
    .output(v.array(WindowsHostingSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWindowshostingsDomainName: t.procedure
    .input(
      v.object({
        domain_name: v.pipe(v.string(), v.description('The Windows hosting domain name.')),
        domainName: v.string(),
      }),
    )
    .output(WindowsHostingDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
