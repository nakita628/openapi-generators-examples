import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { EmptySchema, ProfileSchema } from '../components'

const t = initTRPC.create()

export const profilesRouter = t.router({
  getProfilesProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  optionsProfilesProfileId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String, body: EmptySchema })),
    )
    .output(Schema.toStandardSchemaV1(EmptySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchProfilesProfileId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ profileId: Schema.String })))
    .output(Schema.toStandardSchemaV1(ProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
