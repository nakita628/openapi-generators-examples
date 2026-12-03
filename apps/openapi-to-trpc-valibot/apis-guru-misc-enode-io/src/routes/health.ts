import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthVendors: t.procedure
    .output(
      v.pipe(
        v.array(
          v.pipe(
            v.partial(
              v.object({
                displayName: v.pipe(
                  v.string(),
                  v.description('Displayable name of the Vendor'),
                  v.metadata({ examples: ['Tesla'] }),
                ),
                status: v.pipe(
                  v.picklist(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE']),
                  v.description('Ready-state of the Vendor'),
                  v.metadata({ examples: ['READY'] }),
                ),
                vendor: Paths1me1vendors1VendorDeleteParameters0Schema,
              }),
            ),
            v.description('Vendor status and metadata'),
          ),
        ),
        v.metadata({
          examples: [
            [
              { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
              { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
              { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
            ],
          ],
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
