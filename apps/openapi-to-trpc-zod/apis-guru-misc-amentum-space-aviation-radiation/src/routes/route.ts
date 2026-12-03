import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRouteAmbientDose: t.procedure
    .input(
      z.object({
        origin: z.string().meta({ examples: ['YSSY'] }),
        destination: z.string().meta({ examples: ['33.94250107,-118.4079971'] }),
        altitude: z
          .number()
          .meta({ examples: [10.1] })
          .exactOptional(),
        duration: z
          .number()
          .meta({ examples: [5] })
          .exactOptional(),
        initial_altitude: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        cruising_altitudes: z
          .array(z.number())
          .meta({ examples: [[10, 15]] })
          .exactOptional(),
        climb_times: z
          .array(z.number())
          .meta({ examples: [[0.1, 0.5]] })
          .exactOptional(),
        cruising_times: z
          .array(z.number())
          .meta({ examples: [[1, 2]] })
          .exactOptional(),
        descent_time: z
          .number()
          .meta({ examples: [0.5] })
          .exactOptional(),
        final_altitude: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        year: z.int().meta({ examples: [2019] }),
        month: z.int().meta({ examples: [5] }),
        day: z.int().meta({ examples: [21] }),
      }),
    )
    .output(
      z
        .object({
          dose: z
            .object({
              date: z.string().exactOptional(),
              destination: z.string().exactOptional(),
              origin: z.string().exactOptional(),
              units: z.string().exactOptional(),
              value: z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              dose: {
                date: '21/05/2019',
                destination: '33.94250107,-118.4079971',
                origin: 'YSSY',
                units: 'uSv',
                value: 10.911498908287665,
              },
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteEffectiveDose: t.procedure
    .input(
      z.object({
        origin: z.string().meta({ examples: ['YSSY'] }),
        destination: z.string().meta({ examples: ['33.94250107,-118.4079971'] }),
        altitude: z
          .number()
          .meta({ examples: [10.1] })
          .exactOptional(),
        duration: z
          .number()
          .meta({ examples: [5] })
          .exactOptional(),
        initial_altitude: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        cruising_altitudes: z
          .array(z.number())
          .meta({ examples: [[10, 15]] })
          .exactOptional(),
        climb_times: z
          .array(z.number())
          .meta({ examples: [[0.1, 0.5]] })
          .exactOptional(),
        cruising_times: z
          .array(z.number())
          .meta({ examples: [[1, 2]] })
          .exactOptional(),
        descent_time: z
          .number()
          .meta({ examples: [0.5] })
          .exactOptional(),
        final_altitude: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        year: z.int().meta({ examples: [2019] }),
        month: z.int().meta({ examples: [5] }),
        day: z.int().meta({ examples: [21] }),
      }),
    )
    .output(
      z
        .object({
          dose: z
            .object({
              date: z.string().exactOptional(),
              destination: z.string().exactOptional(),
              origin: z.string().exactOptional(),
              units: z.string().exactOptional(),
              value: z.number().exactOptional(),
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            {
              dose: {
                date: '21/05/2019',
                destination: '33.94250107,-118.4079971',
                origin: 'YSSY',
                units: 'uSv',
                value: 9.90406659800017,
              },
            },
          ],
        }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
