import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const meteringRouter = t.router({
  getMeteringReading: t.procedure
    .input(v.partial(v.object({ account: v.string() })))
    .output(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Reading as provided as input in Wh'),
          ),
          '1.8.1': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          '1.8.2': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          _processingTime: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
          ),
          co2_g_oekostrom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            ),
          ),
          co2_g_standard: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('CO2 Emission of metered energy in a standard mix'),
          ),
          credits: v.pipe(
            v.any(),
            v.description(
              'Update credits this meter has. Gets refilled automtically to prevent too frequent updates',
            ),
          ),
          timeStamp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('API Consensus time this reading was fully received'),
          ),
          ttl: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Time to Live for this reader. If no update is provided it gets decommissioned.',
            ),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMeteringReading: t.procedure
    .input(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Meter Reading (prefered in Wh)'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto account (address) associated with this metering.'),
          ),
          energy: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          secret: v.pipe(
            v.string(),
            v.description(
              'Some private password you might choose on first update. However you need to use the same secret on every further posts.',
            ),
          ),
          value: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alias for 1.8.0')),
          zip: v.pipe(v.string(), v.description('Zipcode (Postleitzahl) of metered location')),
        }),
      ),
    )
    .output(
      v.partial(
        v.object({
          '1.8.0': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Reading as provided as input in Wh'),
          ),
          '1.8.1': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Green energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          '1.8.2': v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Grey energy calculated using Green Power Index (GrünstromIndex) in Wh'),
          ),
          _processingTime: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Time this reading got imported into consensus (e.q. signed timestamp).'),
          ),
          account: v.pipe(
            v.string(),
            v.description('Stromkonto/Metering address allocated (this is not the MELOID!)'),
          ),
          co2_g_oekostrom: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'CO2 Emission of metered energy in a green energy mix (e.q. Ökostromtarif)',
            ),
          ),
          co2_g_standard: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('CO2 Emission of metered energy in a standard mix'),
          ),
          timeStamp: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('API Consensus time this reading was fully received'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
