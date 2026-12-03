import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const healthRouter = t.router({
  getHealthReady: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getHealthVendors: t.procedure
    .output(
      z
        .array(
          z
            .object({
              displayName: z
                .string()
                .meta({ description: 'Displayable name of the Vendor', examples: ['Tesla'] })
                .exactOptional(),
              status: z
                .enum(['READY', 'ELEVATED_ERROR_RATE', 'OUTAGE'])
                .meta({ description: 'Ready-state of the Vendor', examples: ['READY'] })
                .exactOptional(),
              vendor: Paths1me1vendors1VendorDeleteParameters0Schema.exactOptional(),
            })
            .meta({ description: 'Vendor status and metadata' }),
        )
        .meta({
          examples: [
            [
              { displayName: 'Tesla', status: 'READY', vendor: 'TESLA' },
              { displayName: 'BMW', status: 'READY', vendor: 'BMW' },
              { displayName: 'Audi', status: 'READY', vendor: 'AUDI' },
            ],
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
