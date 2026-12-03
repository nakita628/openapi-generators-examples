import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ApplicationsApiUsageSchema, ApplicationsApplicationSchema } from '../components'

const t = initTRPC.create()

export const AppRouter = t.router({
  getAppApiUsageApplicationId: t.procedure
    .input(
      z.object({
        applicationId: z.int32(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        start: z.iso.datetime({ offset: true }).exactOptional(),
      }),
    )
    .output(
      z.object({
        Response: ApplicationsApiUsageSchema.exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAppFirstParty: t.procedure
    .output(
      z.object({
        Response: z.array(ApplicationsApplicationSchema).exactOptional(),
        ErrorCode: z.int32().exactOptional(),
        ThrottleSeconds: z.int32().exactOptional(),
        ErrorStatus: z.string().exactOptional(),
        Message: z.string().exactOptional(),
        MessageData: z.record(z.string(), z.string()).exactOptional(),
        DetailedErrorTrace: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
