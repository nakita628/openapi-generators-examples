import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { SessionActivityResponseSchema, WebhookActivityResponseSchema } from '../components'

const t = initTRPC.create()

export const activityRouter = t.router({
  getActivitySession: t.procedure
    .input(
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          ipAddress: v.string(),
          username: v.string(),
          path: v.string(),
          type: v.string(),
          offset: v.pipe(v.number(), v.integer()),
          limit: v.pipe(v.number(), v.integer()),
          sort: v.pipe(v.string(), v.metadata({ examples: ['-date'] })),
        }),
      ),
    )
    .output(SessionActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActivityWebhooks: t.procedure
    .input(
      v.partial(
        v.object({
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          endpointUrl: v.pipe(v.string(), v.url()),
          event: v.pipe(v.string(), v.metadata({ examples: ['resources.upload'] })),
          statusCode: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
          resourcePath: v.pipe(v.string(), v.metadata({ examples: ['/Production'] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['exampleuser'] })),
          offset: v.pipe(v.number(), v.integer(), v.minValue(0)),
          limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [100] })),
          sort: v.string(),
        }),
      ),
    )
    .output(WebhookActivityResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
