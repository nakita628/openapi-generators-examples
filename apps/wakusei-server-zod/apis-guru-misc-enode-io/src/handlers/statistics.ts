import { os } from '@orpc/server'
import * as z from 'zod'

export const getStatisticsCharging = os
  .route({
    method: 'GET',
    path: '/statistics/charging',
    tags: ['Statistics'],
    summary: 'Get User Charging Statistics',
    description:
      'Returns a normalized timeseries of statistics about power consumption and price for the User.',
    successDescription: 'Successful',
  })
  .input(
    z.object({
      resolution: z.enum(['HOUR', 'DAY', 'WEEK', 'MONTH', 'YEAR']).default('DAY').exactOptional(),
      startDate: z.iso.date(),
      endDate: z.iso.date().exactOptional(),
      vehicleId: z.string().min(1).exactOptional(),
      chargingLocationId: z.string().exactOptional(),
    }),
  )
  .output(
    z
      .array(
        z.object({
          costSum: z.number().meta({ description: 'Total cost in <CURRENCY>', examples: [3.14] }),
          date: z.iso
            .date()
            .meta({ description: 'The start date of this sample within the timeseries' }),
          kw: z
            .object({
              max: z.number().meta({ examples: [78] }),
              mean: z.number().meta({ examples: [61] }),
              min: z.number().meta({ examples: [0] }),
            })
            .meta({ description: 'Aggregate statistics for charge rate in kW' }),
          kwhSum: z
            .number()
            .meta({ description: 'Total power consumption in kWh', examples: [120] }),
          price: z
            .object({
              max: z.number().meta({ examples: [78] }),
              mean: z.number().meta({ examples: [61] }),
              min: z.number().meta({ examples: [0] }),
            })
            .meta({ description: 'Aggregate statistics for power price (<CURRENCY> per kWh)' }),
        }),
      )
      .meta({
        examples: [
          [
            {
              costSum: 3.14,
              date: '2021-01-19T09:37:36.845Z',
              kw: { max: 78, mean: 61, min: 0 },
              kwhSum: 120,
              price: { max: 14.4, mean: 14.1, min: 13.8 },
            },
          ],
        ],
      }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
