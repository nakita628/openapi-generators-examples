import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MemberSchema, MemberSponsoredLegislationSchema, MembersSchema } from '../components'

const t = initTRPC.create()

export const memberRouter = t.router({
  getMember: t.procedure
    .input(
      z.object({
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        fromDateTime: z.string().exactOptional(),
        toDateTime: z.string().exactOptional(),
        currentMember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideId: t.procedure
    .input(
      z.object({
        bioguideId: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
      }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdSponsoredLegislation: t.procedure
    .input(
      z.object({
        bioguideId: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdCosponsoredLegislation: t.procedure
    .input(
      z.object({
        bioguideId: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongress: t.procedure
    .input(
      z.object({
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        offset: z.int().exactOptional(),
        limit: z.int().exactOptional(),
        currentMember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCode: t.procedure
    .input(
      z.object({
        stateCode: z.string(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        limit: z.int().exactOptional(),
        currentMember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCodeDistrict: t.procedure
    .input(
      z.object({
        stateCode: z.string(),
        district: z.int(),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        currentMember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongressStateCodeDistrict: t.procedure
    .input(
      z.object({
        stateCode: z.string(),
        district: z.int(),
        congress: z.int32().min(1).max(119),
        format: z.enum(['xml', 'json']).default('xml').exactOptional(),
        currentMember: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
