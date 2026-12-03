import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListViolationEventsResponseSchema } from '../components'

const t = initTRPC.create()

export const violationEventsStartTimeEndTimeRouter = t.router({
  getViolationEventsStartTimeEndTime: t.procedure
    .input(
      z.object({
        startTime: z.iso.datetime({ offset: true }),
        endTime: z.iso.datetime({ offset: true }),
        thingName: z.string().min(1).max(128).exactOptional(),
        securityProfileName: z
          .string()
          .regex(/[a-zA-Z0-9:_-]+/)
          .min(1)
          .max(128)
          .exactOptional(),
        behaviorCriteriaType: z.enum(['STATIC', 'STATISTICAL', 'MACHINE_LEARNING']).exactOptional(),
        listSuppressedAlerts: z.boolean().exactOptional(),
        verificationState: z
          .enum(['FALSE_POSITIVE', 'BENIGN_POSITIVE', 'TRUE_POSITIVE', 'UNKNOWN'])
          .exactOptional(),
        nextToken: z.string().exactOptional(),
        maxResults: z.int().min(1).max(250).exactOptional(),
      }),
    )
    .output(ListViolationEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
