import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const routeRouter = t.router({
  getRouteAmbientDose: t.procedure
    .input(
      v.object({
        origin: v.pipe(v.string(), v.metadata({ examples: ['YSSY'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['33.94250107,-118.4079971'] })),
        altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [10.1] }))),
        duration: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        initial_altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        cruising_altitudes: v.optional(
          v.pipe(v.array(v.number()), v.metadata({ examples: [[10, 15]] })),
        ),
        climb_times: v.optional(
          v.pipe(v.array(v.number()), v.metadata({ examples: [[0.1, 0.5]] })),
        ),
        cruising_times: v.optional(v.pipe(v.array(v.number()), v.metadata({ examples: [[1, 2]] }))),
        descent_time: v.optional(v.pipe(v.number(), v.metadata({ examples: [0.5] }))),
        final_altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2019] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [21] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            dose: v.partial(
              v.object({
                date: v.string(),
                destination: v.string(),
                origin: v.string(),
                units: v.string(),
                value: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRouteEffectiveDose: t.procedure
    .input(
      v.object({
        origin: v.pipe(v.string(), v.metadata({ examples: ['YSSY'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['33.94250107,-118.4079971'] })),
        altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [10.1] }))),
        duration: v.optional(v.pipe(v.number(), v.metadata({ examples: [5] }))),
        initial_altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        cruising_altitudes: v.optional(
          v.pipe(v.array(v.number()), v.metadata({ examples: [[10, 15]] })),
        ),
        climb_times: v.optional(
          v.pipe(v.array(v.number()), v.metadata({ examples: [[0.1, 0.5]] })),
        ),
        cruising_times: v.optional(v.pipe(v.array(v.number()), v.metadata({ examples: [[1, 2]] }))),
        descent_time: v.optional(v.pipe(v.number(), v.metadata({ examples: [0.5] }))),
        final_altitude: v.optional(v.pipe(v.number(), v.metadata({ examples: [0] }))),
        year: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2019] })),
        month: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [5] })),
        day: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [21] })),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            dose: v.partial(
              v.object({
                date: v.string(),
                destination: v.string(),
                origin: v.string(),
                units: v.string(),
                value: v.number(),
              }),
            ),
          }),
        ),
        v.metadata({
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
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
