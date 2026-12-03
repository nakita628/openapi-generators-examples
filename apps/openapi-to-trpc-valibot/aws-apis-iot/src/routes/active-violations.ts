import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListActiveViolationsResponseSchema } from '../components'

const t = initTRPC.create()

export const activeViolationsRouter = t.router({
  getActiveViolations: t.procedure
    .input(
      v.partial(
        v.object({
          thingName: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          securityProfileName: v.pipe(
            v.string(),
            v.regex(/[a-zA-Z0-9:_-]+/),
            v.minCodePoints(1),
            v.maxCodePoints(128),
          ),
          behaviorCriteriaType: v.picklist(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']),
          listSuppressedAlerts: v.boolean(),
          verificationState: v.picklist([
            'FALSE_POSITIVE',
            'BENIGN_POSITIVE',
            'TRUE_POSITIVE',
            'UNKNOWN',
          ]),
          nextToken: v.string(),
          maxResults: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(250)),
        }),
      ),
    )
    .output(ListActiveViolationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
