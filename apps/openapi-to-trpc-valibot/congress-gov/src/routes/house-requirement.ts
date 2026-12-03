import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  HouseRequirementSchema,
  HouseRequirementsSchema,
  MatchCommunicationsSchema,
} from '../components'

const t = initTRPC.create()

export const houseRequirementRouter = t.router({
  getHouseRequirement: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(HouseRequirementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumber: t.procedure
    .input(
      v.object({
        requirementNumber: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
      }),
    )
    .output(HouseRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumberMatchingCommunications: t.procedure
    .input(
      v.object({
        requirementNumber: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MatchCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
