import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
} from '../components'

const t = initTRPC.create()

export const telegrafsRouter = t.router({
  getTelegrafs: t.procedure
    .input(v.partial(v.object({ orgID: v.string() })))
    .output(TelegrafsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafs: t.procedure
    .input(TelegrafRequestSchema)
    .output(TelegrafSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafID: t.procedure
    .input(v.object({ telegrafID: v.string() }))
    .output(TelegrafSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTelegrafsTelegrafID: t.procedure
    .input(
      v.object({
        telegrafID: v.string(),
        config: v.optional(v.string()),
        description: v.optional(v.string()),
        metadata: v.optional(v.partial(v.object({ buckets: v.array(v.string()) }))),
        name: v.optional(v.string()),
        orgID: v.optional(v.string()),
      }),
    )
    .output(TelegrafSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafID: t.procedure
    .input(v.object({ telegrafID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDLabels: t.procedure
    .input(v.object({ telegrafID: v.string() }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDLabels: t.procedure
    .input(v.object({ telegrafID: v.string(), labelID: v.optional(v.string()) }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDLabelsLabelID: t.procedure
    .input(v.object({ telegrafID: v.string(), labelID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDMembers: t.procedure
    .input(v.object({ telegrafID: v.string() }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDMembers: t.procedure
    .input(v.object({ telegrafID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDMembersUserID: t.procedure
    .input(v.object({ userID: v.string(), telegrafID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDOwners: t.procedure
    .input(v.object({ telegrafID: v.string() }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDOwners: t.procedure
    .input(v.object({ telegrafID: v.string(), id: v.string(), name: v.optional(v.string()) }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDOwnersUserID: t.procedure
    .input(v.object({ userID: v.string(), telegrafID: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
