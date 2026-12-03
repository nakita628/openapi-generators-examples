import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  StandardSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  getStandards: t.procedure
    .input(
      z.object({
        active: z.boolean().exactOptional(),
        resource_type: z.literal('technical_service').exactOptional(),
      }),
    )
    .output(z.object({ standards: z.array(StandardSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStandardsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        body: z.object({
          active: z.boolean().exactOptional(),
          values: z.object({ regex: z.string().exactOptional() }).exactOptional(),
          description: z.string().exactOptional(),
          inclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
          exclusions: z.array(StandardInclusionExclusionSchema).exactOptional(),
        }),
      }),
    )
    .output(StandardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceType: t.procedure
    .input(z.object({ ids: z.array(z.string()), resource_type: z.literal('technical_services') }))
    .output(z.object({ resources: z.array(StandardAppliedSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceTypeId: t.procedure
    .input(z.object({ id: z.string(), resource_type: z.literal('technical_services') }))
    .output(StandardAppliedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
