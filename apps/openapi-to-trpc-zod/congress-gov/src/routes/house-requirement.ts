import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  HouseRequirementSchema,
  HouseRequirementsSchema,
  MatchCommunicationsSchema,
} from '../components'

const t = initTRPC.create()

export const houseRequirementRouter = t.router({
  getHouseRequirement: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(HouseRequirementsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumber: t.procedure
    .input(
      z.object({
        requirementNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(HouseRequirementSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getHouseRequirementRequirementNumberMatchingCommunications: t.procedure
    .input(
      z.object({
        requirementNumber: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(MatchCommunicationsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
