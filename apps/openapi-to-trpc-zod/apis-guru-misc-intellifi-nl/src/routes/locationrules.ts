import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdReadOnlySchema,
  IdSchema,
  LabelSchema,
  LocationRuleParametersSchema,
  LocationRuleSchema,
  LocationRuleTypeSchema,
  LocationRuleUpdateSchema,
  ResponseDefaultResourceSchema,
  ResponseEnvelopeSchema,
  RuleEnabledSchema,
  TimeCreatedSchema,
  TimeUpdatedSchema,
} from '../components'

const t = initTRPC.create()

export const locationrulesRouter = t.router({
  getLocationrules: t.procedure
    .input(
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.boolean().default(false).exactOptional(),
        limit: z.int().default(100).exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.boolean().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z.number().exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
        enabled: RuleEnabledSchema.exactOptional(),
      }),
    )
    .output(
      z.intersection(
        ResponseEnvelopeSchema,
        z.object({ results: z.array(LocationRuleSchema).exactOptional() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postLocationrules: t.procedure
    .input(LocationRuleUpdateSchema)
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getLocationrulesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(LocationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putLocationrulesId: t.procedure
    .input(
      z.object({
        id: z.string(),
        conditions: z
          .object({
            from_location: IdSchema.exactOptional(),
            to_location: IdSchema.exactOptional(),
          })
          .meta({
            description:
              'Scope of this rule, e.g. moves at or away from a specific location or towards a specific location. The `from_location` is mandatory. The `to_location` is either mandatory, optional or not allowed depending on rule type.',
          })
          .exactOptional(),
        enabled: RuleEnabledSchema.exactOptional(),
        label: LabelSchema.exactOptional(),
        parameters: LocationRuleParametersSchema.exactOptional(),
        type: LocationRuleTypeSchema.exactOptional(),
      }),
    )
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteLocationrulesId: t.procedure
    .input(z.object({ id: z.string() }))
    .output(ResponseDefaultResourceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
