import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const usageReportRouter = t.router({
  getUsageReport: t.procedure
    .input(v.partial(v.object({ period: v.string() })))
    .output(
      v.partial(
        v.object({
          usage: v.array(
            v.pipe(
              v.partial(
                v.object({
                  from: v.pipe(
                    v.string(),
                    v.description('Period Start Date'),
                    v.metadata({ readOnly: true }),
                  ),
                  to: v.pipe(
                    v.string(),
                    v.description('Period End Date'),
                    v.metadata({ readOnly: true }),
                  ),
                  product: v.pipe(
                    v.string(),
                    v.description('Product'),
                    v.metadata({ readOnly: true }),
                  ),
                  variable: v.pipe(
                    v.string(),
                    v.description('Variable'),
                    v.metadata({ readOnly: true }),
                  ),
                  description: v.pipe(
                    v.string(),
                    v.description('Description'),
                    v.metadata({ readOnly: true }),
                  ),
                  quantity: v.pipe(
                    v.string(),
                    v.description('Quantity'),
                    v.metadata({ readOnly: true }),
                  ),
                  unit: v.pipe(v.string(), v.description('Unit'), v.metadata({ readOnly: true })),
                }),
              ),
              v.description('Usage'),
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
