import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MemberSchema, MemberSponsoredLegislationSchema, MembersSchema } from '../components'

const t = initTRPC.create()

export const memberRouter = t.router({
  getMember: t.procedure
    .input(
      v.object({
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        fromDateTime: v.optional(v.string()),
        toDateTime: v.optional(v.string()),
        currentMember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideId: t.procedure
    .input(
      v.object({ bioguideId: v.string(), format: v.optional(v.picklist(['xml', 'json']), 'xml') }),
    )
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdSponsoredLegislation: t.procedure
    .input(
      v.object({
        bioguideId: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberBioguideIdCosponsoredLegislation: t.procedure
    .input(
      v.object({
        bioguideId: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(MemberSponsoredLegislationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongress: t.procedure
    .input(
      v.object({
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        currentMember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCode: t.procedure
    .input(
      v.object({
        stateCode: v.string(),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        limit: v.optional(v.pipe(v.number(), v.integer())),
        currentMember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberStateCodeDistrict: t.procedure
    .input(
      v.object({
        stateCode: v.string(),
        district: v.pipe(v.number(), v.integer()),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        currentMember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMemberCongressCongressStateCodeDistrict: t.procedure
    .input(
      v.object({
        stateCode: v.string(),
        district: v.pipe(v.number(), v.integer()),
        congress: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(119),
        ),
        format: v.optional(v.picklist(['xml', 'json']), 'xml'),
        currentMember: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    )
    .output(MembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
