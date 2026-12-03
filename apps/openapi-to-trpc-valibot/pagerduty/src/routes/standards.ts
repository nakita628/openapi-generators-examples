import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  StandardSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  getStandards: t.procedure
    .input(
      v.partial(v.object({ active: v.boolean(), resource_type: v.literal('technical_service') })),
    )
    .output(v.partial(v.object({ standards: v.array(StandardSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStandardsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        body: v.partial(
          v.object({
            active: v.boolean(),
            values: v.partial(v.object({ regex: v.string() })),
            description: v.string(),
            inclusions: v.array(StandardInclusionExclusionSchema),
            exclusions: v.array(StandardInclusionExclusionSchema),
          }),
        ),
      }),
    )
    .output(StandardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceType: t.procedure
    .input(v.object({ ids: v.array(v.string()), resource_type: v.literal('technical_services') }))
    .output(v.partial(v.object({ resources: v.array(StandardAppliedSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceTypeId: t.procedure
    .input(v.object({ id: v.string(), resource_type: v.literal('technical_services') }))
    .output(StandardAppliedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
