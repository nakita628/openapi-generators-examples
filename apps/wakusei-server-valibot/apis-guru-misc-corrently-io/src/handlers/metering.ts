import { os } from '@orpc/server'
import * as v from 'valibot'

export const getMeteringReading = os
  .route({
    method: 'GET',
    path: '/metering/reading',
    tags: ['Metering (Decorator)'],
    summary: 'Meter Reading',
    description: 'Retrieves a metered reading using account (Stromkonto).\n',
    successDescription: 'Success',
  })
  .input(v.object({ account: v.optional(v.string()) }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMeteringReading = os
  .route({
    method: 'POST',
    path: '/metering/reading',
    tags: ['Metering (Decorator)'],
    summary: 'Meter Reading',
    description:
      'Post meter reading and get it decorated. Best practice is to first create a new Stromkonto with the register method and choose a nice secret to protect updates. Now regularly send updates to get readings (consumption) split into green power (1.8.1) and grey power (1.8.2).\n',
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
